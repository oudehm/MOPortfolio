import fs from 'node:fs';
import { VRMLLoader } from 'three/addons/loaders/VRMLLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { Group, Mesh, MeshStandardMaterial, Box3, Vector3 } from 'three';
globalThis.FileReader=class {readAsArrayBuffer(blob){blob.arrayBuffer().then(x=>{this.result=x;this.onloadend?.();});} readAsDataURL(blob){blob.arrayBuffer().then(x=>{this.result='data:'+blob.type+';base64,'+Buffer.from(x).toString('base64');this.onloadend?.();});}};
const [input, outputPath] = process.argv.slice(2);
if (!input || !outputPath) throw new Error('Usage: node convert-board-vrml.mjs input.wrl output.glb');
const source=new VRMLLoader().parse(fs.readFileSync(input,'utf8'));
source.rotation.x=-Math.PI/2;
source.updateMatrixWorld(true);
const batches=new Map();
source.traverse(o=>{if(!o.isMesh)return;const old=o.material;if(Array.isArray(old))throw Error('Unexpected multimaterial');let g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);if(g.index)g=g.toNonIndexed();g.deleteAttribute('uv');
 // Preserve thin board layers with enough depth separation for WebGL.
 const box=new Box3().setFromBufferAttribute(g.getAttribute('position'));
 if (box.max.y-box.min.y < 0.000001 && (box.max.x-box.min.x > .03 || box.max.z-box.min.z > .03)) {
  const pos=g.getAttribute('position');
  for(let i=0;i<pos.count;i++){const y=pos.getY(i);if(Math.abs(y)>.00079 && Math.abs(y)<.001)pos.setY(i,Math.sign(y)*(.0007875+(Math.abs(y)-.0007875)*4));}
 }
if(!g.getAttribute('normal'))g.computeVertexNormals();
 const key=JSON.stringify([old.color.toArray(),old.side,old.transparent,old.opacity,old.vertexColors,Object.keys(g.attributes).sort()]);
 if(!batches.has(key)){const mat=new MeshStandardMaterial({color:old.color.clone().convertLinearToSRGB(),roughness:.85,metalness:0,side:old.side,transparent:old.transparent,opacity:old.opacity,vertexColors:old.vertexColors});batches.set(key,{geometries:[],material:mat});}
 batches.get(key).geometries.push(g);
});
const root=new Group();for(const {geometries,material} of batches.values())root.add(new Mesh(mergeVertices(mergeGeometries(geometries), 0.0000001),material));
const center=new Box3().setFromObject(root).getCenter(new Vector3());root.position.sub(center);root.updateMatrixWorld(true);
const output=await new GLTFExporter().parseAsync(root,{binary:true});
fs.writeFileSync(outputPath,Buffer.from(output));
console.log(outputPath,batches.size,'materials',output.byteLength,'bytes');
