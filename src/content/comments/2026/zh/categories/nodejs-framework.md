---
id: nodejs-framework
language: zh
---

{astro} 是这个类别下的熟面孔了，从 2022 年开始就一直稳居前四，今年则首次夺得冠军！它是一个内容驱动网站的框架，它向浏览器发送的 JavaScript 代码量很少。它还在 [State of JS 2025](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/) 调查的同类产品中获得了最佳满意度。

对 {astro} 来说这是很重要的一年，Astro 团队在一月 [加入了 Cloudflare](https://astro.build/blog/joining-cloudflare/)，并且在六月使用 Rust 重写了编译器后，达成了更快的构建速度。（没错，当前网站就是用 Astro 构建的！）

第二名 {vinext} 也是来自于 Cloudflare，但这个故事非常特别。它是在 {vite} 之上构建的 {nextjs} API 的拷贝，由一名工程师和 AI [在一周内制作完成](https://blog.cloudflare.com/vinext)。它的目标很明确，在任何地方都可以运行 Next.js 项目，不仅仅是在 Vercel 上。

这很快引发了 Cloudflare 和 Vercel 的新一轮斗争。两天后，Vercel 的 CEO [宣布](https://officechai.com/ai/after-cloudflare-created-vercels-next-js-in-a-week-using-ai-vercel-discloses-7-bugs-in-the-new-framework) 他的团队在这个“许愿式编程的产物” 中发现了 7 个安全问题。


那么，它能长久立足吗？它在九月迎来了[1.0 版本](https://blog.cloudflare.com/vinext-nextjs-on-vite/)，Cloudflare 表示，客户们已经开始在生产环境中使用它了。但是有 80% 左右的星标都是在三月之前获得的，并且它必须跟随 Next.js 的每一个变更，这之中智能体承担了大部分工作。长远来看，它的未来仍然是个悬而未决的问题。

被模仿的原版 —— Next.js —— 紧随其后，排名第三。从 [16.3 版本](https://nextjs.org/blog/next-16-3) 中的即时导航，到 [16.5 版本](https://nextjs.org/blog/next-16-5) 中更快的构建速度，Next.js 度过了十分忙碌的一年。Next.js 正在走它自己的路：在大多数都在使用 Vite 的时代背景下，Next.js 在下一个主要版本将 [只支持 Turbopack](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack)，这是他们自己的打包工具。


#### 框架还重要吗？

[TanStack Start](https://tanstack.com/blog/tanstack-start-1-0) 在十月份迎来了 1.0 版本。前五名中没有它，因为它和第十一名的 {tanstack-router} 在同一个仓库中。很多开发者认为它也许是 Next.js 的最佳平替。

Kent C. Dodds [在一篇文章里解释了](https://kody.codes/blog/why-we-moved-kody-from-remix-3-to-tanstack-start) 自己为什么在 TanStack Start 作者的帮助下，把产品从 {remix} 3 迁移到了 TanStack Start。Remix 3 没有一个客户端的路由，所以他用智能体做了一个，然后花费数月进行修复。他的结论是：

> 如果你的智能体总是在重新实现框架本该提供的功能，那说明问题出在框架上，而不是智能体上。

所以，答案是肯定的，框架仍然是重要的：它们能一次性解决那些棘手的问题，无论是为你，还是为你的智能体。
