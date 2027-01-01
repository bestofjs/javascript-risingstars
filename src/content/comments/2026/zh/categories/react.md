---
id: react
language: zh
---

{remotion} and {astryx} take the first two places. We cover both in the Overall ranking, so let's start with number 3.

#### shadcn/ui moves to Base UI

{shadcnui} gained 28,000 stars, even more than last year. In July, [Base UI replaced Radix](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) as the default for new projects. These are the libraries that handle the behavior and the accessibility of the components. Radix is still supported, so you don't have to migrate.

The same month, [React Aria](https://ui.shadcn.com/docs/changelog/2026-07-react-aria) became the third option. This library from Adobe is often praised for its accessibility, and you can now use it with all the shadcn/ui styles.

If you want to migrate to Base UI, the [shadcn/ui skill](https://ui.shadcn.com/docs/changelog/2026-03-cli-v4) can guide your coding agent to convert the components one by one. The team preferred a skill to a codemod because the code is in your project, and you may have customized it.

#### React and coding agents

Agents have become very good at writing React, and it starts to influence technical choices. In August, Lauren Tan from Cursor explained that they had moved most of their app [from Solid to React](https://x.com/poteto/status/2089227731305464150). One of the reasons: agents were "quite bad at writing good Solid code".

{react-doctor}, number 7, checks React code for problems with state, effects, performance, security and accessibility. You can run it on every pull request, or install it as a skill for your agent. Its slogan, "Your agent writes bad React", already sounds a bit dated to me, but automatic checks are useful whoever writes the code. Telemetry is on by default, and you can turn it off.

#### React Compiler in Rust

React Compiler optimizes your components at build time, so you don't need to write `useMemo` and `useCallback` by hand. In June, the team merged [a Rust version](https://github.com/facebook/react/pull/36173) to make builds faster. It's still experimental. Most of the code was written by AI, with an architecture guided by humans.

#### json-render

{json-render}, number 6, is an experiment from Vercel to let AI generate user interfaces. You define a catalog of components, the model returns JSON that describes how to combine them, and your app renders the result. The model can only use what is in your catalog, so the interface stays consistent with your design. Almost half of its stars came in January, the month of its launch.
