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

这是一个很艰难的决定。我们一直在想，如果脱离了 AI，这个项目还有意义吗？毫无疑问 Remotion 是有意义的 —— 在“智能体”出现之前，开发者们就已经使用它多年了。Hyp​​erFrames 虽然也可以手动操作，但它最初就是为智能体而构建的，其定位也是一款“AI 视频编辑器”。这两者之间的界限十分模糊，明年我们或许需要重新划定这道界限。

#### 亚军： {pretext}

[Pretext](https://github.com/chenglou/pretext) 是一个由前 React 核心成员 [Cheng Lou](https://x.com/_chenglou) 开发的微型 TypeScript 库，能在不操作 DOM 的前提下对多行文本进行测量和布局。它先通过 canvas 对文本进行测量，然后使用纯算数的方式计算换行和高度，避免了重排的时间损耗。无论是 CJK 、从右到左排布的阿拉伯文，或者是 emoji 它都支持。它支持几乎全部的书写系统。

真正让它爆火的，是它足够好玩：因为布局被简化成了纯粹的数学计算，那么文字可以绕着任何移动的物体排版。

在三月份发布的几天里，X 上就充斥着许多自制的动画，从重制的 《Bad Apple》视频到文本中穿梭的发光龙，每一次整活的“重置”都相当于给这个库打了广告。它在最初发布的 24 小时内狂揽 16000 星标。你可以亲自看一看它们的 [官方 Demo](https://chenglou.me/pretext/)。

#### Number 3: {astryx}

{astryx} is the design system that Meta used internally for eight years, [open-sourced in June](https://astryx.atmeta.com/blog/introducing-astryx): more than 150 React components, themes, templates, and a CLI that agents can use to find the right component and read its API. With {shadcnui}, you copy the components and own the code. With Astryx, you install a package and get the updates, but it's still in beta and requires React 19.

Under the hood, it's built with {stylex}, also from Meta: you write your styles in JavaScript, and they are compiled to atomic CSS.

So, are we entering the post-Tailwind CSS era? Not so fast! You don't have to write StyleX to use Astryx, and you can even [customize it with Tailwind classes](https://github.com/meta/astryx#readme). {tailwind-css} is still number 36 overall, with about 7,600 new stars, almost the same as last year, while StyleX gained about 1,600. The king will keep its crown for a long time, but it's good to see another approach getting attention.
