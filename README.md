# Mariam Oudeh, Portfolio

Personal portfolio of Mariam Oudeh, a Computer Engineering senior at CSU Sacramento focused on embedded systems and PCB design, with an interest in biomedical devices. Live at https://mariamoudeh.dev.

## Featured project

**Automated Hydroponic Greenhouse** (senior capstone, Spring to Fall 2026): four custom KiCad boards (controller, power distribution, lighting, pumps) around an STM32H753, plus lighting firmware and crop duty-cycle profiles for 14 crops. The case study is in `capstone.html`. The boards are fabricated and in bring-up testing; the USB-C port does not connect yet, so firmware is loaded over ST-Link and SWD.

- Case study: `capstone.html`
- PCB repository: https://github.com/oudehm/seniorDesignPCB

## Other projects

- [Bluetooth RC Car](https://github.com/oudehm/BluetoothRCCar): STM32L432KC with UART command parsing and PWM differential drive.
- [Mandelbrot Visualizer](https://github.com/oudehm/MandelbrotSet) and [Particle Simulation](https://github.com/oudehm/Particles): C++ graphics and physics.
- [Skystar](https://github.com/oudehm/skystar): site for a handmade upcycled-denim goods business.
- TRIO Digital Records System: records system built for TRIO Educational Talent Search at American River College, 150+ students.

## About this site

Plain HTML, CSS and JavaScript with no frameworks or build step, hosted on GitHub Pages. The 3D board viewer uses `model-viewer` (license in `assets/capstone/`), and the board models are converted with `scripts/convert-board-vrml.mjs`.

To preview locally:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Contact

- Email: m3oudeh@gmail.com
- LinkedIn: https://www.linkedin.com/in/mariam-oudeh/
- GitHub: https://github.com/oudehm
