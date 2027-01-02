---
id: conclusion
language: en
---

Ten years ago, the conclusion of our [first edition](https://risingstars.js.org/2016/en) started with these words: "Despite the JavaScript fatigue™ and the dramas...". At that time, we were tired of choosing between too many frameworks and build tools.

Today, an agent can get you started with a framework you barely know. You might feel that choice later, when you need to track down a slow page or deploy an update.

Brooks Lybrand, from the Remix team, writes about where that fatigue went in [Do frameworks matter anymore?](https://brookslybrand.com/posts/do-frameworks-matter-anymore/):

> People can stop being fatigued by JavaScript, and thank goodness because we all know we're fatigued by the AI hype/doomer cycle.

I think we all feel it. The pace is insane: new models, new capabilities, new workflows... What you learned in spring may be outdated in autumn.

#### Rewriting a framework in one week

With AI, copying an existing project has never been so cheap. The best example is {vinext}, number 2 of the backend category: one engineer and AI needed only [one week and about $1,100 in tokens](https://blog.cloudflare.com/vinext) to recreate the API of {nextjs}. A few years ago, nobody would have tried!

But a fast copy is not a great product. As shadcn [wrote](https://x.com/shadcn/status/2085163855408214356) in August:

> it has indeed never been easier to steal ideas, and yet there has never been less polish in products people launch.

#### Open source teams join big companies

This year, the teams behind {astro} and {vite} joined Cloudflare. In July, Vercel [acquired](https://vercel.com/blog/vercel-acquires-better-auth) the team behind {better-auth}, our special pick of last year. The library stays free and open source.

The end is different for Deno, our [overall winner in 2020](https://risingstars.js.org/2020/en). In October, the whole team [joined Cloudflare](https://deno.com/blog/cloudflare), to work on its Workers platform. The runtime will get fixes for one more year, then the team will stop its development. It's a logical move to me: with {bun} in a similar space, there was not enough room for both. But let's give credit to Deno: it ran TypeScript directly from the start, and today Node.js does it too.

#### Security and tired maintainers

The attacks on npm packages that we mentioned last year did not stop: even Axios [was compromised](https://unit42.paloaltonetworks.com/monitoring-npm-supply-chain-attacks/) in March.

Maintainers are tired too. Sindre Sorhus, one of the most prolific open source developers of our ecosystem, [closed the door](https://x.com/sindresorhus/status/2105693826690298314) in October:

> Due to AI, I have disabled external pull requests on all my repos. Open source, as we have known it, was fun while it lasted.

#### What's next?

Developers now ask AI instead of reading books and blogs, and the people who taught us the web [pay the price](https://molily.de/web-dev-education/). Axel Rauschmayer has explained JavaScript since 2005: his income from books went to zero, and his 2ality blog is [temporarily offline](https://2ality.com).

On the other hand, AI gives incredible power to people who know what to build. One developer can now finish projects that needed a whole team. But you still have to choose the right tools, and to see when the result is wrong. The better you know the landscape, the better you can guide your agents.

Agents also write more code than we can review, so I expect verification to be a big topic in 2027. Two ideas to explore:

- **Property-based testing**: you describe a rule that must always be true, and the tool generates inputs to try to break it. [fast-check](https://github.com/dubzzz/fast-check) has done it for years, {tear} arrived in December, and [TanStack Oracles](https://github.com/TanStack/oracles) is made for coding agents.
- **Proofs in the types**: with [gdp-ts](https://github.com/rauchg/gdp-ts), a sensitive function does not compile if you forgot to check the user's permissions. Its lint rules come as an [optional preset](https://www.ultracite.ai/docs/presets#authorization-proofs-with-gdp-ts) of the linter Ultracite.

We are in the middle of an industrial revolution, and we watch it happen in real time. It's easy to see only what we lose. So let's appreciate the good things of this edition: Meta opened {astryx}, a design system it kept internal for eight years. {vite-plus} became open source. {solid} shipped version 2.0 after five years of work. And {pretext}, a tiny library about text layout, made developers play for days.

Open source is changing, but people still build and share, and it's still fun. See you next year!
