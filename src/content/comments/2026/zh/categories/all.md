---
id: all
language: zh
---

#### 年度总冠军： {remotion} 🏆

{remotion} 不是新面孔了。它的 Github 仓库是 2020 年创建的，[首个公开版本](https://www.remotion.dev/blog/introducing-remotion) 发布于 2021 年 2 月。其核心理念很简单：通过编写 React 代码来制作视频。一个视频就是一个 React 组件，这个组件知道当前的帧数。基于此，可以使用任何你掌握的技能（组件、属性、CSS、来自 API 的数据等）来制作视频。

所以为什么它在 2026 年获得了 57000 星标以获得了冠军呢？一月，{remotion} 团队发布了它们的官方 [智能体 Skills](https://www.remotion.dev/docs/ai/skills)：就是一套指令，它指导 Claude Code 或 Codex 等编程智能体如何编写优质 Remotion 代码。同月，{remotion} 获得了约 9000 星标，这是一整年里它们成绩最好的一个月。

智能体难以使用传统的视频编辑软件，但它们却很擅长编写 React 代码，这样就很合理了。描述你想要什么样的视频，让智能体去编写组件，预览结果并进行迭代。十一月时，他们团队写道：Remotion 的 skills 已经成为[人们使用 Remotion 制作视频的默认方式](https://www.remotion.dev/blog/make-videos-programmatically-interactively-and-agentically)。


但在这个过程中，人类仍然参与其中：Remotion Studio 今年实现了全面交互化。当智能体处理得不够准确时，你可以手动选择、拖拽、修剪或裁剪其中的元素。

在你开始之前，先查看一下许可：对于个人及规模在 3 人（含）以下的公司，Remotion 是免费的。更大规模的公司则需要[购买许可](https://www.remotion.dev/docs/license/pricing)。


一个源自 2020 年的构想，在六年之后找到了它最理想的用户群体：不仅包括 React 开发人员，还包括他们的智能体！

**平心而论，本可有另一位胜出者。** 此排名未包含 AI 项目，因为 AI 项目在它们自己的排行榜里。3 月推出的 {hyperframes} 同样支持通过代码生成视频，它使用的是纯 HTML，而非 React。该项目收获了约 11.6 万颗星标，数量是 Remotion 的两倍！如果总榜包含全部类别，{hyperframes} 本可位居榜首。

It was not an easy decision. The question we ask is: is AI at the center of what the project offers today? For Remotion, the answer is no: developers used it for years before agents. You can use HyperFrames by hand too, but it was built for agents and it presents itself as an AI video editor.

{n8n}, the most popular project of 2025, is the hardest case. It was created in 2019, and you can still automate your work without AI. But today it presents itself as [a platform for AI agents](https://github.com/n8n-io/n8n), so it's in the AI ranking. Here, its 50,000 stars would make it number 3! The line is thin, and we may have to draw it again next year.

#### 亚军： {pretext}

[Pretext](https://github.com/chenglou/pretext) 是一个由前 React 核心成员 [Cheng Lou](https://x.com/_chenglou) 开发的微型 TypeScript 库，能在不操作 DOM 的前提下对多行文本进行测量和布局。它先通过 canvas 对文本进行测量，然后使用纯算数的方式计算换行和高度，避免了重排的时间损耗。无论是 CJK 、从右到左排布的阿拉伯文，或者是 emoji 它都支持。它支持几乎全部的书写系统。

真正让它爆火的，是它足够好玩：因为布局被简化成了纯粹的数学计算，那么文字可以绕着任何移动的物体排版。

在三月份发布的几天里，X 上就充斥着许多自制的动画，从重制的 《Bad Apple》视频到文本中穿梭的发光龙，每一次整活的“重置”都相当于给这个库打了广告。它在最初发布的 24 小时内狂揽 16000 星标。你可以亲自看一看它们的 [官方 Demo](https://chenglou.me/pretext/)。

#### 季军： {astryx}

{astryx} 是 Meta 内部用了八年的设计系统，[在今年六月开源了](https://astryx.atmeta.com/blog/introducing-astryx)。它包含 150 多个 React 组件、主题和模板，还提供了一个 CLI 工具，智能体可以以此查找所需组件并查阅其 API。与 {shadcnui} 不同 —— 后者采用“复制组件代码并自行掌控”的模式 —— Astryx 则是通过安装软件包来使用，并可获取后续更新。不过，Astryx 目前仍处于测试阶段，且要求使用 React 19。

在底层它使用同样来自 Meta 的 {stylex} 构建：你以 JavaScript 形式编写样式，这些样式会被编译为原子化 CSS。

那么，我们是否正在进入“后 Tailwind CSS”时代呢？先别急！使用 Astryx 并不意味着必须编写 StyleX 代码，你甚至可以[利用 Tailwind 类名对其进行自定义](https://github.com/meta/astryx#readme)。{tailwind-css} 依然稳居总榜第 36 位，今年获得了约 7600 星标，与去年基本持平。而 StyleX 则新增了约 1600 颗星。Tailwind CSS 还会长期稳坐霸主地位，难以撼动。但能看到另一种技术方案受到关注，终归是一件好事。
