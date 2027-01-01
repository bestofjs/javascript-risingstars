---
id: conclusion
language: zh
---

十年前，在我们[第一期](https://risingstars.js.org/2016/en) 的总结中，我们写道：“虽然 2016 年出现了‘JS 疲劳’，也发生了戏剧性的事件……”。当时我们已经疲于在各种框架和构建工具中做出选择。

如今，在智能体的帮助下，即便你对某个框架知之甚少，也能直接上手使用。不过，这个选择所带来的后果，可能要等到你排查页面为什么变慢，或者是某一次更新部署的时候才能感受得到了。

Remix 团队的 Brooks Lybrand 在他的文章 [框架还重要吗？](https://brookslybrand.com/posts/do-frameworks-matter-anymore/) 中探讨了“那种疲劳感”后来的去向：

> 大家终于可以摆脱“JavaScript 疲劳”了 —— 这可真是太好了，毕竟我们都知道，大家早已对那种“AI 炒作”与“末日论”交替循环的局面感到疲惫不堪。

我认为大家都已经有所察觉，各种工具的迭代速度都快得惊人：新模型、新功能、新工作流……春天刚学的东西，可能到了秋天就已经过时了。

#### Rewriting a framework in one week

With AI, copying an existing project has never been so cheap.

最好的例子就是 {vinext}，后端类的第二名：一位工程师加上一个 AI 只需要 [一周时间，以及约 1100 美元的 token 费用](https://blog.cloudflare.com/vinext) 来重建 {nextjs} 的 API。放在几年前，根本没人会去尝试！

但是一个速成的复制品并不是一个优质的产品。就像 Shadecn 在八月 [所写](https://x.com/shadcn/status/2085163855408214356) ：

> 窃取创意确实变得前所未有的容易，然而人们所推出的产品，其打磨程度却也前所未有的匮乏。

#### Open source teams join big companies

今年，{astro} 和 {vite} 的团队陆续加入了 Cloudflare。Vercel 在七月 [收购](https://vercel.com/blog/vercel-acquires-better-auth) 了 {better-auth} 团队 —— 这个项目曾是我们去年的特别推荐。该项目将持续保持免费和开源。

Deno（our [overall winner in 2020](https://risingstars.js.org/2020/en)）则有不同的结局。他们整个团队在十月 [加入了 Cloudflare](https://deno.com/blog/cloudflare)，参与 Cloudflare Workers 平台的开发。该运行时环境还将获得为期一年的修复更新，此后团队将停止对其进行开发。在我看来，这是一个合理的决定：既生 {bun}，何生 Deno？二者处在相似的领域，容不下两者并存。不过，我们应该对 Deno 的贡献给予肯定：它从一开始就支持直接运行 TypeScript，而如今 Node.js 也具备了这一能力。

#### Security and tired maintainers

我们去年曾提及针对 npm 软件包的攻击，今年也并未停止：甚至连 Axios 也在 3 月份[遭到了入侵](https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/)。

开源项目的维护者们也有点累了。Sindre Sorhus 是我们生态系统中最活跃、产出最丰富的开源作者之一，他在 10 月份也 [关上了门](https://x.com/sindresorhus/status/2105693826690298314)：

> 因为 AI，我禁用了我全部仓库的全部外部拉取请求。我们所熟知的“开源”，曾有过一段美好的时光，但如今已成往事。

#### What's next?

Developers now ask AI instead of reading books and blogs, and the people who taught us the web [pay the price](https://molily.de/web-dev-education/). Axel Rauschmayer has explained JavaScript since 2005: his income from books went to zero, and his 2ality blog is [temporarily offline](https://2ality.com).

On the other hand, AI gives incredible power to people who know what to build. One developer can now finish projects that needed a whole team. But you still have to choose the right tools, and to see when the result is wrong. The better you know the landscape, the better you can guide your agents.

Agents also write more code than we can review, so I expect verification to be a big topic in 2027. Two ideas to explore:

- **Property-based testing**: you describe a rule that must always be true, and the tool generates inputs to try to break it. [fast-check](https://github.com/dubzzz/fast-check) has done it for years, {tear} arrived in December, and [TanStack Oracles](https://github.com/TanStack/oracles) is made for coding agents.
- **Proofs in the types**: with [gdp-ts](https://github.com/rauchg/gdp-ts), a sensitive function does not compile if you forgot to check the user's permissions.

{react}, {vuejs} and {nodejs} were already there in 2016, and they are still here. So are we! See you next year!