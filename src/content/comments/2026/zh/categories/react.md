---
id: react
language: zh
---

{remotion} 和 {astryx} 赢得了冠军和亚军。我们在总榜中已经对其二者有相关探讨。所以下面我们从第 3 位开始。

#### shadcn/ui 迁移到了 Base UI

{shadcnui} 赢得了 2.8 万颗星标，甚至比去年还多。在七月，[Base UI 取代了 Radix](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) 成为了新项目的默认选项。这些库解决了处理组件的行为和可访问性的问题。不必惊慌，Radix 仍受支持，因此你不是必须迁移。

同月，[React Aria](https://ui.shadcn.com/docs/changelog/2026-07-react-aria) 成为了除上述二者外的第三个选项。Adobe 推出的这个库，因其良好的无障碍性而经常受到称赞。现在你还可以将其与 shadcn/ui 的所有样式结合使用。

如果你想要迁移到 Base UI，这个 [shadcn/ui Skill](https://ui.shadcn.com/docs/changelog/2026-03-cli-v4) 可以协助你的编码智能体一个一个地将组件代码转译过去。该团队更倾向于使用 Skill 而非“代码转换工具”，因为代码就在你的项目中，而你可能已经对其进行了定制。


#### React 和编码智能体

智能体在编写 React 代码上已经非常出色，而且这已经对技术选型产生一定的影响。今年八月，Cursor 团队的 Lauren Tan 解释了为何他们将他们大多数的应用都 [从 Solid 迁移到了 React](https://x.com/poteto/status/2089227731305464150)。其中一个理由是：智能体在写好 Solid 代码这件事上的表现非常糟糕。

第七名的 {react-doctor}，它会检查你的 React 代码，找到与状态、副作用、性能、安全或可访问性的相关问题。你可以在任何拉取请求上使用它，或者是在你的智能体上作为 Skill 安装它。它的口号是“你的智能体写了很差的 React 代码，我帮你揪出问题”，但这口号在我看来已经有些过时了。但自动化检查终归是有用的 —— 无论代码出自谁手。在 {react-doctor} 上，遥测功能默认开启，但你可以将其关闭。


#### React 编译器拥抱 Rust

React 编译器在构建时会自动优化你的组件，因此你无需手动编写 `useMemo` 和 `useCallback`。React 编译器团队在六月合并了 [一个 Rust 版本](https://github.com/facebook/react/pull/36173)，提升了构建速度。但这仍处于实验阶段。在此过程中智能体承担了大部分编码工作，但架构由人类主导。

#### json-render

第六名的 {json-render}，是 Vercel 的一个实验，尝试让 AI 来生成用户界面。开发者定义好一套组件库，模型会返回一个描述如何去组装这些组件 JSON 数据，接着你的应用会给出渲染结果。由于模型只能使用组件库中已有的元素，因此生成的界面可以始终保持一致的设计。它发布于一月，而它超过半数星标都是发布当月获得的。
