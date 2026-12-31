---
id: build
language: ja
---

昨年に続き、ツール部門の1位は{bun}です。2026年に約11,800スターを獲得しました。

今年の大きな話題の一つは、BunをZigからRustに移植した巨大なプルリクエストです。追加された行数は100万行を超えました！作者のJarred Sumner氏は、AIエージェントに作業の大半を任せ、11日間で終えました。[移植の理由と方法](https://bun.com/blog/bun-in-rust)は本人が説明しています。クラッシュの心配に疲れていたことと、Rustなら多くのメモリバグをコンパイル時に見つけられることが理由です。新しいコードの検証には、TypeScriptで書かれた膨大なテストスイートを使いました。

全員が納得したわけではありません。Zigの作者は、人間のレビューなしに大量のコードをリリースする決定を[批判しました](https://andrewkelley.me/post/my-thoughts-bun-rust-rewrite.html)。Rust版は8月に[Bun 1.4](https://bun.com/blog/bun-v1.4)としてリリースされました。メモリ使用量が減り、Node.jsとの互換性も向上しています。

しかし今年最大の話題は、3月に{vite-plus}が[オープンソース](https://voidzero.dev/posts/announcing-vite-plus-alpha)になったことです。当初は商用製品として発表されましたが、いきなり3位に入りました。{vite-plus}は、{vite}、{vitest}、{oxc}（OxlintとOxfmt）、{rolldown}を、1つのコマンド`vp`と1つの設定ファイルにまとめます。新しいプロジェクトのたびにツールチェーンを組み立てるのに疲れた人に向いています。

そして6月、これらのツールを手がけるVoidZeroが、[Cloudflareへの合流](https://voidzero.dev/posts/voidzero-cloudflare)を発表しました。VoidZeroは、{vuejs}の作者として知られるEvan You氏が創業した会社です。Evan氏は理由を率直に語っています。オープンソースのツールで収益を上げるのは難しいのです。良い知らせもあります。すべてのプロジェクトはMITライセンスのままで、Evan氏とチームが引き続き開発を率います。
