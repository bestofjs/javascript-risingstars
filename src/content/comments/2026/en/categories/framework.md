---
id: framework
language: en
---

{react} is number 1 again, in a year of stability. It has a new home, the independent [React Foundation](https://react.dev/blog/2026/02/24/the-react-foundation), and one main release, [React 19.3](https://react.dev/blog/2026/09/09/react-19-3), which makes animations between two views easier. Most of the action was around React rather than inside it: see the React ecosystem, just below.

#### Solid 2.0, five years later

The big release of the year comes from {solid}, up from number 10 to number 5. [Version 2.0](https://www.solidjs.com/blog/solid-2-0-the-long-hold/) arrived in November, five years after 1.0.

Solid made signals popular: when a value changes, only the parts of the page that use it are updated. Version 2.0 extends this idea to async data. A computed value can now return a promise, and everything that depends on it knows how to wait. There is less code to write for loading states and race conditions.

It also helps your agents: in development, Solid detects common reactivity mistakes, and tells you where they are and how to fix them.

The price is a lot of breaking changes. This [side-by-side comparison](https://component-party.dev/compare/solid1-vs-solid2/) is a good way to see what is different.

#### Svelte and Vue.js

{svelte} celebrated its 10th birthday 🎂 at number 2. The main release was [SvelteKit 3](https://svelte.dev/blog/sveltekit-3-is-here), described by the team as "the same framework with a little more polish".

{vuejs}, number 3, is still preparing version 3.6. Its Vapor Mode, an optional way to compile components without the virtual DOM, has been [feature complete](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1) since July, but the stable version is not there yet. One to watch in 2027!
