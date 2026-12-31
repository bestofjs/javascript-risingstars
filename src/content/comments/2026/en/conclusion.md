---
id: conclusion
language: en
---

Ten years ago, the conclusion of our [first edition](https://risingstars.js.org/2016/en) started with these words: "Despite the JavaScript fatigue™ and the dramas...". At that time, we were tired of choosing between too many frameworks and build tools.

In 2026, the framework wars are over. Brooks Lybrand, from the Remix team, says it well in [Do frameworks matter anymore?](https://brookslybrand.com/posts/do-frameworks-matter-anymore/):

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

#### What to expect in 2027?

No bets this year! The times are crazier than ever, and there is a huge spectrum between the negative and the positive views.

On the negative side, read [The death of web development education](https://molily.de/web-dev-education/). People who taught us the web cannot make a living from it anymore, because developers now ask AI. One of them is Axel Rauschmayer, who has explained JavaScript since 2005: the income from the books went to zero, and the famous 2ality blog is [temporarily offline](https://2ality.com).

On the positive side, AI amplifies what skilled developers can do. If you know what to build and how to judge the result, you can go further than ever, even alone. But it also means that "the rich get richer": the gap may grow with those who are still learning.

Both sides are true at the same time, and maybe that is why we are so tired. The JavaScript fatigue did not last forever: {react}, {vuejs} and {nodejs} were already there in 2016, and they are still here. Let's see what remains of this one. See you next year!
