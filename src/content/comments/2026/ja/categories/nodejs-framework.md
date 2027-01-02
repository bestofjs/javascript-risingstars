---
id: nodejs-framework
language: ja
---

{astro}はこのカテゴリの上位の常連です。2022年から毎年4位以内に入り、今年ついに初の1位になりました！コンテンツ中心のWebサイト向けのフレームワークで、ブラウザに送るJavaScriptをごくわずかに抑えます。[State of JS 2025](https://2025.stateofjs.com/en-US/libraries/meta-frameworks/)の調査でも、メタフレームワークのカテゴリで最も高い満足度を得ました。

大きな動きのある1年でした。1月に開発チームが[Cloudflareに加わり](https://astro.build/blog/joining-cloudflare/)、6月には[Astro 7](https://astro.build/blog/astro-7/)が、Rustで書き直したコンパイラでビルドを高速化しました。（はい、このサイトもAstroで作っています！）

2位の{vinext}もCloudflare発ですが、経緯はまったく違います。{vite}の上に{nextjs}のAPIを再現したもので、エンジニア1人とAIが[1週間で](https://blog.cloudflare.com/vinext)作りました。目的は、Vercelに限らず、どこでもNext.jsアプリを動かせるようにすることです。

これをきっかけに、CloudflareとVercelの争いがすぐに再燃しました。2日後、VercelのCEOは、この「バイブコーディングで作られたフレームワーク」に自社チームが7件のセキュリティ問題を見つけたと[発表しました](https://officechai.com/ai/after-cloudflare-created-vercels-next-js-in-a-week-using-ai-vercel-discloses-7-bugs-in-the-new-framework)。

9月に[バージョン1.0](https://blog.cloudflare.com/vinext-nextjs-on-vite/)が登場し、Cloudflareによると、顧客が本番環境で使っています。しかし、スターの約80%は3月末までに集まったものです。Next.jsの変更にすべて追従する必要もあり、その作業の多くをエージェントが担っています。長期的にどうなるかは、まだわかりません。

本家のNext.jsは、すぐ後ろの3位です。[バージョン16.3](https://nextjs.org/blog/next-16-3)のInstant Navigationsや、[バージョン16.5](https://nextjs.org/blog/next-16-5)のビルド高速化など、忙しい1年でした。独自路線も進めています。エコシステムの大半がViteを選ぶ中、次のメジャーバージョンは自社のバンドラーである[Turbopackだけをサポート](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack)します。

#### フレームワークはまだ必要か？

[TanStack Start](https://tanstack.com/blog/tanstack-start-1-0)は、10月にバージョン1.0になりました。TanStack Routerとリポジトリが同じなので、ランキングでは{tanstack-router}としてまとめて11位です。それでも、多くの開発者がNext.jsに代わる最良の選択肢だと考えています。

Kent C. Dodds氏は、自分の製品を{remix} 3からTanStack Startに[移行した理由](https://kody.codes/blog/why-we-moved-kody-from-remix-3-to-tanstack-start)を説明しています。移行には、TanStack Startの作者も協力しました。Remix 3にはクライアントサイドのルーターがないので、エージェントが自作し、その修正に何か月も費やしたそうです。Dodds氏の結論はこうです。

> エージェントがフレームワークの機能を何度も作り直しているなら、それはエージェントではなく、フレームワークに問題があるというサインだ。

つまり、フレームワークはまだ必要です。難しい問題はフレームワークが一度解決してくれるので、開発者もエージェントも解き直さずに済みます。
