---
id: build
language: zh
---

Like last year, {bun} is the winner of the tooling category, with about 11,800 stars gained in 2026.

One of the biggest stories of the year was the gigantic pull request that ported Bun from Zig to Rust: more than one million lines added! Jarred Sumner, its creator, used AI agents to do most of the work in 11 days. He explains [why and how he did it](https://bun.com/blog/bun-in-rust): he was tired of worrying about crashes, and Rust catches many memory bugs at compile time. The huge test suite, written in TypeScript, was used to check the new code.

Not everybody was convinced: the creator of Zig [criticized](https://andrewkelley.me/post/my-thoughts-bun-rust-rewrite.html) the decision to ship so much code without human review. The Rust version was released in August with [Bun 1.4](https://bun.com/blog/bun-v1.4), which also uses less memory and improves the compatibility with Node.js.

However, the biggest story of the year is {vite-plus} becoming [open source](https://voidzero.dev/posts/announcing-vite-plus-alpha) in March. It was first announced as a commercial product, and it goes straight to number 3. Vite+ brings together {vite}, {vitest}, {oxc} (Oxlint and Oxfmt) and {rolldown} behind a single command, `vp`, and a single config file. It's a good choice if you are tired of assembling your toolchain for every new project.

Then in June, VoidZero, the company behind all these tools, founded by Evan You (also known as the creator of {vuejs}), announced that it was [joining Cloudflare](https://voidzero.dev/posts/voidzero-cloudflare). Evan is honest about the reason: making money with open-source tools is hard. The good news: all the projects keep their MIT license, and Evan and his team continue to lead them.
