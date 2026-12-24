# Design

The graduation photo sets everything. The page background is the photo's own night sky, so the portrait has no frame.

- Colour (`src/tokens.css`): night `#04060a`, tassel gold `#f0a640` for actions and selection, stage-screen azure `#27b3f5` for "arrived" states and the contact section.
- Type: Archivo only, self-hosted. Wider and heavier for headings, normal width for text.
- Motion: the stage lights come up once on load and lean towards the pointer. Elsewhere, motion only answers an action or shows live nodes. All of it is off under `prefers-reduced-motion`.
- Content: everything is visible without opening anything, and lives in `src/data.js`.
- Claims: a skill is only selectable if a job or project in `src/data.js` backs it. A test checks this.
