---
id: react
language: en
---

You can read the stories of {remotion} and {astryx}, the top 2, in the Overall ranking. Here, let's talk about the trend behind many of these projects: agents write React now.

They even influence technical choices. In August, we learned that Cursor had moved most of its app [from Solid to React](https://x.com/poteto/status/2089227731305464150). One of the reasons: agents were "quite bad at writing good Solid code". It's a big advantage for {react}, and a challenge for every new framework.

#### Who checks the code?

Writing React is easy for an agent. Writing good React is another story!

This is the idea of {react-doctor}, a newcomer at number 7: "Your agent writes bad React. This catches it". It scans your project to find problems with state, effects, performance, security or accessibility. You can run it yourself, on every pull request, or let your agent use it as a skill. Note that telemetry is on by default, but you can turn it off.

{shadcnui}, number 3, tries to avoid the mistakes in the first place. Since March, [its own skill](https://ui.shadcn.com/docs/changelog/2026-03-cli-v4) teaches agents how to use the components.

Then in July, [Base UI replaced Radix](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) as the default for new projects. You don't have to migrate, but if you want to, there is a skill for that too: your agent converts the components one by one. Why not a classic migration script? "Because you own the code", and you may have changed it.

#### React Compiler goes to Rust

React Compiler optimizes your components automatically, so you don't need to write `useMemo` and `useCallback` by hand. In June, the team merged [a Rust version](https://github.com/facebook/react/pull/36173) to make builds faster. It's still experimental, and here again agents did a lot of the work: the architecture was guided by humans, but most of the code was written by AI.

#### What's next?

With {json-render}, number 6, AI builds the interface while your app is running. You define the components it can use, and it combines them to answer the user. Almost half of its stars came in January, the month of its launch. Is it just a launch effect, or the future of our interfaces? Let's see next year!
