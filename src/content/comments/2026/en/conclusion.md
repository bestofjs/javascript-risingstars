---
id: conclusion
language: en
---

Ten years ago, the conclusion of our [first edition](https://risingstars.js.org/2016/en) started with these words: "Despite the JavaScript fatigue™ and the dramas...". At that time, we were tired of choosing between too many frameworks and build tools.

Ten years ago, choosing a framework could feel like the biggest decision in a project. Today, an agent can get you started in one you barely know. You might feel that choice later, when you need to track down a slow page or deploy an update.

Brooks Lybrand, from the Remix team, writes about where that fatigue went in [Do frameworks matter anymore?](https://brookslybrand.com/posts/do-frameworks-matter-anymore/):

> People can stop being fatigued by JavaScript, and thank goodness because we all know we're fatigued by the AI hype/doomer cycle.

I think we all feel it. The pace is insane: new models, new capabilities, new workflows... What you learned in spring may be outdated in autumn.

#### Rewriting is cheap, polish is not

The best example is {vinext}, number 2 of the backend category: one engineer and AI needed only [one week and about $1,100 in tokens](https://blog.cloudflare.com/vinext) to recreate the API of {nextjs}. A few years ago, nobody would have tried!

But a fast copy is not a great product. As shadcn [wrote](https://x.com/shadcn/status/2085163855408214356) in August:

> it has indeed never been easier to steal ideas, and yet there has never been less polish in products people launch.

#### Open source needs a home

This year, the teams behind {astro} and {vite} joined Cloudflare. In July, Vercel [acquired](https://vercel.com/blog/vercel-acquires-better-auth) the team behind {better-auth}, our special pick of last year. The library stays free and open source.

The end is different for Deno. In October, the whole team [joined Cloudflare](https://deno.com/blog/cloudflare), to work on its Workers platform. The runtime will get fixes for one more year, then the team will stop its development. It's a logical move to me: with {bun} in a similar space, there was not enough room for both. But let's give credit to Deno: it ran TypeScript directly from the start, and today Node.js does it too.

#### What was difficult

Trust. The attacks on npm packages that we mentioned last year did not stop: even Axios [was compromised](https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/) in March.

Maintainers are tired too. Sindre Sorhus, one of the most prolific open source developers of our ecosystem, [closed the door](https://x.com/sindresorhus/status/2105693826690298314) in October:

> Due to AI, I have disabled external pull requests on all my repos. Open source, as we have known it, was fun while it lasted.

Writing code became cheap, but reviewing it still takes human time.

#### What will 2027 bring?

No bets this year! Two things I'm watching are how people learn web development and what experienced developers can build with AI.

As more developers turn to AI for answers, what happens to the people who taught us the web? [The death of web development education](https://molily.de/web-dev-education/) looks at what's changing. Axel Rauschmayer has explained JavaScript since 2005. His income from books went to zero, and his 2ality blog is [temporarily offline](https://2ality.com).

If you know what to build and how to judge the result, AI can help you go further on your own. I wonder how people who are just starting out will learn to make those judgments as more of the code is written for them.

Back in 2016, {react}, {vuejs} and {nodejs} were already part of the picture. They're still here, even as the way we work with them changes. What will we be glad we learned about our tools when we look back on 2027? See you next year!
