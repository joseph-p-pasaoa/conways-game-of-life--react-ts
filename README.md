# Conway's Game of Life: A Tribute

## Developer: [Joseph P. Pasaoa](https://github.com/joseph-p-pasaoa) - [(LI)](https://www.linkedin.com/in/josephpasaoa)

![screenshot](./static/20-0803-screencap.png)

A personal implementation of [Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life), under current development, using Typescript and React, looking towards statistics collection and data presentation.

**Play it:** [tribute-to-conway.netlify.app](https://tribute-to-conway.netlify.app/)

---

### Project History
I wrote this in 2020. In 2026 I updated its tooling: Create React App became Vite, `node-sass` became Sass, and I moved to React 19, Material UI 9, TypeScript 7 and Node 24. I also added tests and CI. The simulation, design and styles are otherwise the originals.

The original code is at the [`original-2020`](https://github.com/joseph-p-pasaoa/conways-game-of-life--react-ts/tree/original-2020) tag.

### Technologies Implemented
+ React 19
+ TypeScript 7
+ Vite and Vitest
+ Material UI
+ Node.js 24
+ SCSS
+ CSS3
+ HTML5

### Setup
+ To run this project, clone this repo and inside the project folder use Node 24 or later and npm:
  ```
  $ npm install
  $ npm start
  ```
+ The app site will be found at: http://localhost:11011
+ Run the tests with `npm test`

### To Dos
- Input to select percentage of randomize living cells in new board
- Redux me
- Foresight coloration option (for e.g., black = not going to die, red = going to die)
- Info Sidebar
- Grid units customization
- Grid size customization
- Draggable toggling of cells
- Stats <!-- alive, deaths, births, etc. -->
- Stat Visualizations
- Theme options
- Brushes / templates

---

Dedicated to [John Conway](https://arstechnica.com/science/2020/04/john-conway-inventor-of-the-game-of-life-has-died-of-covid-19/), the mathematician who developed this automaton system and passed April 2020 at 82, from the Coronavirus. Rest in Peace.
