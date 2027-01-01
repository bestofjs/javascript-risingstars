---
id: framework
language: ja
---

安定した1年を過ごした{react}が、今年も1位です。Reactは、独立した組織である[React Foundation](https://react.dev/blog/2026/02/24/the-react-foundation)に移りました。今年の主なリリースは[React 19.3](https://react.dev/blog/2026/09/09/react-19-3)だけで、2つの画面を切り替えるアニメーションを作りやすくなりました。動きが多かったのは、React本体よりもその周辺です。すぐ下の「React エコシステム」をご覧ください。

#### 5年ぶりのメジャーバージョン、Solid 2.0

今年の大型リリースは、10位から5位に上がった{solid}です。1.0から5年後の11月に、[バージョン2.0](https://www.solidjs.com/blog/solid-2-0-the-long-hold/)が登場しました。

シグナルを広めたのはSolidです。値が変わると、ページの中でその値を使う部分だけが更新されます。バージョン2.0は、この考え方を非同期データに広げました。算出値がPromiseを返せるようになり、それに依存するものはすべて、完了を待つことができます。ローディング状態や競合状態のために書くコードが減ります。

エージェントの助けにもなります。開発時には、Solidがリアクティビティのよくある間違いを検出し、場所と直し方を教えてくれます。

その代償は、多くの破壊的変更です。違いを知るには、この[新旧の比較](https://component-party.dev/compare/solid1-vs-solid2/)が役立ちます。

#### SvelteとVue.js

2位の{svelte}は10歳の誕生日を迎えました🎂。主なリリースは[SvelteKit 3](https://svelte.dev/blog/sveltekit-3-is-here)で、開発チームは「同じフレームワークを、もう少し磨いたもの」と説明しています。

3位の{vuejs}は、バージョン3.6の準備を続けています。仮想DOMを使わずにコンポーネントをコンパイルするオプション機能、Vapor Modeは、7月に[機能がすべて揃いました](https://github.com/vuejs/core/releases/tag/v3.6.0-rc.1)が、安定版はまだ出ていません。2027年の注目株です！
