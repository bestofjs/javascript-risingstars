---
id: all
language: zh
---

#### Overall winner: {remotion} 🏆

{remotion} is not a newcomer. The repository was created in 2020 and [the first public version](https://www.remotion.dev/blog/introducing-remotion) came in February 2021, behind a simple idea: create videos by writing React code. A video is a React component that knows the current frame number, so you can use everything you already know: components, props, CSS, data from an API...

So why did it win in 2026, with more than 57,000 stars in a single year? In January, the team published its official [Agent Skills](https://www.remotion.dev/docs/ai/skills): a set of instructions that teach coding agents such as Claude Code or Codex how to write good Remotion code. The same month, the project gained about 9,000 stars, its best month of the year.

It makes sense: agents cannot use a traditional video editor easily, but they are good at writing React. Describe the video you want, let the agent write the components, preview the result and iterate. In November, the team wrote that skills had become ["the default way people make videos with Remotion"](https://www.remotion.dev/blog/make-videos-programmatically-interactively-and-agentically).

The human is still in the loop: Remotion Studio became fully interactive this year. You can select, drag, trim and crop elements by hand when the agent does not get it right.

Before you start, check the license: Remotion is free for individuals and companies of up to 3 people. Bigger companies need [a paid license](https://www.remotion.dev/docs/license/pricing).

An idea from 2020 that found its perfect users six years later: not only React developers, but also their agents!

**To be fair, there could have been another winner.** This ranking does not include AI projects, as they have their own category. {hyperframes}, launched in March, also creates videos from code, with plain HTML instead of React. It gained about 116,000 stars, twice as many as Remotion! With a different tag, it would be number 1 here.

It was not an easy decision. The question we ask is: does the project still make sense without AI? Remotion does, developers used it for years before agents. You can use HyperFrames by hand too, but it was built for agents and it presents itself as an AI video editor. The line is thin, and we may have to draw it again next year.

#### Number 2: {pretext}

[Pretext](https://github.com/chenglou/pretext) 是一个由前 React 核心成员 [Cheng Lou](https://x.com/_chenglou) 开发的微型 TypeScript 库，能在不操作 DOM 的前提下对多行文本进行测量和布局。它先通过 canvas 对文本进行测量，然后使用纯算数的方式计算换行和高度，避免了重排的时间损耗。无论是 CJK 、从右到左排布的阿拉伯文，或者是 emoji 它都支持。它支持几乎全部的书写系统。

真正让它爆火的，是它足够好玩：因为布局被简化成了纯粹的数学计算，那么文字可以绕着任何移动的物体排版。

在三月份发布的几天里，X 上就充斥着许多自制的动画，从重制的 《Bad Apple》视频到文本中穿梭的发光龙，每一次整活的“重置”都相当于给这个库打了广告。它在最初发布的 24 小时内狂揽 16000 星标。你可以亲自看一看它们的 [官方 Demo](https://chenglou.me/pretext/)。
