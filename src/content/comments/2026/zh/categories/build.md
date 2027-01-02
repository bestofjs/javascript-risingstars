---
id: build
language: zh
---

和去年一样，{bun} 在工具这个类别下夺得了冠军。它在 2026 年大约获得了 11800 个星标。

对于 Bun 来说，今年最大的事件就是从 Zig 移植到 Rust，当时的 PR 包含了百万行数量级的代码改动！Bun 的作者，Jarred Sumner，在 11 天内使用 AI 完成了大部分工作。他解释了 [为什么这么做，以及怎么做](https://bun.com/blog/bun-in-rust)：他厌倦了总是担心程序崩溃，而 Rust 能在编译期捕获许多内存错误。那套用 TypeScript 编写的庞大测试套件，则用来验证新代码。

但并不是所有人都对此深信不疑：Zig 的作者[批评](https://andrewkelley.me/post/my-thoughts-bun-rust-rewrite.html)了这种在脱离人工审查的情况下发布如此多代码的决定。
 
Bun 的 Rust 版本于 8 月与 Bun 1.4 一起发布，Bun 1.4 也使用更少的内存，并提高了与 Node.js 的兼容性。

然而，本年度最大的事件是 {vite-plus} 在三月[开源](https://voidzero.dev/posts/announcing-vite-plus-alpha)。它最初是以商业产品的身份发布的，一经推出便直接跻身第三位。Vite+ 将 {vite}、{vitest}、{oxc}（包含 Oxlint 和 Oxfmt）以及 {rolldown} 整合在一起，通过单一命令 `vp` 和统一的配置文件即可进行管理。如果你厌倦了为每个新项目重新搭建工具链，那么 {vite-plus} 这是一个不错的选择。

随后在 6 月，这些工具背后的公司，由尤雨溪（Evan You，即Vue.js的创建者）所创立的 VoidZero，[宣布加入 Cloudflare](https://voidzero.dev/posts/voidzero-cloudflare)。尤雨溪很坦诚地说，通过开源工具赚钱并非一件容易的事。但好消息是，这些项目都保留了原有的 MIT 许可，并且尤雨溪和他的团队将继续负责主导这些项目。

