# Design

Three colours: cream `#f3eee3`, black `#111111`, orange `#d9541e`. Order: hero, Experience, Projects, Skills, Contact.

- Colour (`src/tokens.css`): the hero and reading sections are cream with black text, projects and contact are black. Each project slide is one of the three colours. Orange is the name, the lines that draw themselves, and whatever is selected or finished. Cream or orange never carries small text on the other; small text on orange is black.
- Type: Archivo only, self-hosted. Its width axis is part of the design: the letters of the name widen near the pointer.
- Backgrounds are flat. No moving lights or glows.
- Photo: a cutout (`public/ahmed-1320.webp`, `ahmed-660.webp`) standing in front of the name.
- Motion (`src/scroll.js`): GSAP and ScrollTrigger, with Lenis smoothing the wheel. Each project slide runs a small simulation of what the project does, only while it is on screen. Everything stops under `prefers-reduced-motion`.
- Projects: with a large screen, scrolling moves the slides sideways. Otherwise it is a native swipeable strip. Arrows and the arrow keys work in both.
- Content: everything lives in `src/data.js`. Simulations are labelled when they show numbers that aren't measured.
- Claims: a skill is only selectable if a job or project in `src/data.js` backs it. A test checks this.
