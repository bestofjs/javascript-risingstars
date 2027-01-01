---
id: conclusion
language: zh
---

十年前，在我们[第一期](https://risingstars.js.org/2016/en) 的总结中，我们写道：“虽然 2016 年出现了‘JS 疲劳’，也发生了戏剧性的事件……”。当时我们已经疲于在各种框架和构建工具中做出选择。

Ten years ago, choosing a framework could feel like the biggest decision in a project. Today, an agent can get you started in one you barely know. You might feel that choice later, when you need to track down a slow page or deploy an update.

Brooks Lybrand, from the Remix team, writes about where that fatigue went in [Do frameworks matter anymore?](https://brookslybrand.com/posts/do-frameworks-matter-anymore/):

> 大家终于可以摆脱“JavaScript 疲劳”了 —— 这可真是太好了，毕竟我们都知道，大家早已对那种“AI 炒作”与“末日论”交替循环的局面感到疲惫不堪。

我认为大家都已经有所察觉，各种工具的迭代速度都快得惊人：新模型、新功能、新工作流……春天刚学的东西，可能到了秋天就已经过时了。

#### 重写成本低，打磨价更高

最好的例子就是 {vinext}，后端类的第二名：一位工程师加上一个 AI 只需要 [一周时间，以及约 1100 美元的 token 费用](https://blog.cloudflare.com/vinext) 来重建 {nextjs} 的 API。放在几年前，根本没人会去尝试！

但是一个速成的复制品并不是一个优质的产品。就像 Shadecn 在八月 [所写](https://x.com/shadcn/status/2085163855408214356) ：

> 窃取创意确实变得前所未有的容易，然而人们所推出的产品，其打磨程度却也前所未有的匮乏。

#### “开源” 需要一个归宿

今年，{astro} 和 {vite} 的团队陆续加入了 Cloudflare。Vercel 在七月 [收购](https://vercel.com/blog/vercel-acquires-better-auth) 了 {better-auth} 团队 —— 这个项目曾是我们去年的特别推荐。该项目将持续保持免费和开源。

Deno 则有不同的结局。他们整个团队在十月 [加入了 Cloudflare](https://deno.com/blog/cloudflare)，参与 Cloudflare Workers 平台的开发。该运行时环境还将获得为期一年的修复更新，此后团队将停止对其进行开发。在我看来，这是一个合理的决定：既生 {bun}，何生 Deno？二者处在相似的领域，容不下两者并存。不过，我们应该对 Deno 的贡献给予肯定：它从一开始就支持直接运行 TypeScript，而如今 Node.js 也具备了这一能力。

#### 难点是什么

信任问题。我们去年曾提及针对 npm 软件包的攻击，今年也并未停止：甚至连 Axios 也在 3 月份[遭到了入侵](https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/)。

开源项目的维护者们也有点累了。Sindre Sorhus 是我们生态系统中最活跃、产出最丰富的开源作者之一，他在 10 月份也 [关上了门](https://x.com/sindresorhus/status/2105693826690298314)：

> 因为 AI，我禁用了我全部仓库的全部外部拉取请求。我们所熟知的“开源”，曾有过一段美好的时光，但如今已成往事。

写代码的成本变低了，但仍然需要人类投入时间来审查代码。

#### What will 2027 bring?

No bets this year! Two things I'm watching are how people learn web development and what experienced developers can build with AI.

As more developers turn to AI for answers, what happens to the people who taught us the web? [The death of web development education](https://molily.de/web-dev-education/) looks at what's changing. Axel Rauschmayer has explained JavaScript since 2005. His income from books went to zero, and his 2ality blog is [temporarily offline](https://2ality.com).

If you know what to build and how to judge the result, AI can help you go further on your own. I wonder how people who are just starting out will learn to make those judgments as more of the code is written for them.

Back in 2016, {react}, {vuejs} and {nodejs} were already part of the picture. They're still here, even as the way we work with them changes. What will we be glad we learned about our tools when we look back on 2027? See you next year!