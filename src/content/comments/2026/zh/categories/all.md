---
id: all
language: zh
---

[Pretext](https://github.com/chenglou/pretext) 是一个由前 React 核心成员 [Cheng Lou](https://x.com/_chenglou) 开发的微型 TypeScript 库，能在不操作 DOM 的前提下对多行文本进行测量和布局。它先通过 canvas 对文本进行测量，然后使用纯算数的方式计算换行和高度，避免了重排的时间损耗。无论是 CJK 、从右到左排布的阿拉伯文，或者是 emoji 它都支持。它支持几乎全部的书写系统。

真正让它爆火的，是它足够好玩：因为布局被简化成了纯粹的数学计算，那么文字可以绕着任何移动的物体排版。

在三月份发布的几天里，X 上就充斥着许多自制的动画，从重制的 《Bad Apple》视频到文本中穿梭的发光龙，每一次整活的“重置”都相当于给这个库打了广告。它在最初发布的 24 小时内狂揽 16000 星标。你可以亲自看一看它们的 [官方 Demo](https://chenglou.me/pretext/)。
