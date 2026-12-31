---
id: nodejs-framework
language: zh
---

{astro} is a regular at the top of this category: in the top 4 every year since 2022, and now number 1 for the first time! It's a framework for content-driven websites that sends very little JavaScript to the browser. It also got the best satisfaction score of its category in the [State of JS 2025](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/) survey.

It was a big year: the team [joined Cloudflare](https://astro.build/blog/joining-cloudflare/) in January, and [Astro 7](https://astro.build/blog/astro-7/) made builds faster in June, with a compiler rewritten in Rust. (Yes, this site is built with Astro!)

At number 2, {vinext} also comes from Cloudflare, but the story is very different. It's a copy of the {nextjs} API built on top of {vite}, made by one engineer and AI [in one week](https://blog.cloudflare.com/vinext). The goal: run Next.js apps anywhere, not only on Vercel.

It quickly became a new round of the fight between Cloudflare and Vercel. Two days later, the CEO of Vercel [announced](https://officechai.com/ai/after-cloudflare-created-vercels-next-js-in-a-week-using-ai-vercel-discloses-7-bugs-in-the-new-framework) that his team had found 7 security issues in this "vibe-coded framework".

Is it here to stay? [Version 1.0](https://blog.cloudflare.com/vinext-nextjs-on-vite/) came in September, and Cloudflare says that customers use it in production. But about 80% of its stars came before the end of March, and it has to follow every change made by Next.js, with agents doing a big part of the job. Its long-term future is still an open question.

The original is just behind, at number 3. Next.js had a busy year, from Instant Navigations in [version 16.3](https://nextjs.org/blog/next-16-3) to faster builds in [version 16.5](https://nextjs.org/blog/next-16-5). And it goes its own way: the next major version will [only support Turbopack](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack), its own bundler, when most of the ecosystem chose Vite.

#### Do frameworks still matter?

[TanStack Start](https://tanstack.com/blog/tanstack-start-1-0) reached version 1.0 in October. You will not see it in the top 5, as it lives in the same repository as {tanstack-router} (number 11), but many developers consider it the best alternative to Next.js.

Kent C. Dodds explained [why he moved his product](https://kody.codes/blog/why-we-moved-kody-from-remix-3-to-tanstack-start) from {remix} 3 to TanStack Start, with the help of its creator. Remix 3 has no client-side router, so his agents built one, then spent months fixing it. His conclusion:

> When your agents keep rebuilding framework features, that's a signal about the framework, not the agents.

So yes, frameworks still matter: they solve the hard problems once, for you and for your agents.
