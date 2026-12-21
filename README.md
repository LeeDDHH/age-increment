# Age Increment

誕生日の報告文と、名前入りのバースデーカードを作れる静的サイトです。公開版 v3 のHTML・CSS・JavaScriptとドット絵を収録しています。

**すぐに公開する場合は、同梱の `cloudflare-pages.zip` をそのまま Cloudflare Pages にアップロードしてください。** 外側のソース一式のZIPは、最初に一度だけ展開します。管理画面から公開するだけなら、ビルド、Node.js、APIキー、データベースは不要です。

## Cloudflare Pages で公開する

### 管理画面から公開

1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/) にログインし、公開先のアカウントで **Workers & Pages** を開きます。
2. **Create application** を選び、Pages の **Get started** から **Drag and drop your files** に進みます。
3. プロジェクト名を指定します。たとえば `age-increment` が使用済みの場合は別の名前を選びます。
4. **このREADMEと同じ階層にある `cloudflare-pages.zip`** をドラッグ＆ドロップします。`dist` フォルダを直接アップロードすることもできます。
5. **Deploy site** または **Save and Deploy** を選びます。完了後、表示された `https://<プロジェクト名>.pages.dev` を開きます。

ソース一式を置いたフォルダには、説明書とテストも入っています。公開対象は `dist` の中身だけです。公開ルートに `index.html` があることを確認してください。

**Git連携を予定している場合** は、最初から [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) を選びます。Direct Upload で作成したプロジェクトを後からGit連携方式へ変更するには、新しいプロジェクトが必要です。Git連携では、このREADMEがある階層をリポジトリのルートに置き、フレームワークは None、ビルドコマンドは空欄、出力ディレクトリは `dist` に設定します。配布用ZIPをGitに含める必要はありません。

### コマンドで公開する場合

Node.js と npm を使う場合は、ターミナルでこのREADMEがあるディレクトリに移動し、次を実行します。初回はブラウザで Cloudflare にログインします。以下の `age-increment` と `main` は、希望するプロジェクト名と本番ブランチ名に合わせてください。

```sh
npx wrangler login
npx wrangler pages project create age-increment --production-branch main
```

すでにプロジェクトがあれば作成の行は省略できます。続いて本番環境に公開します。

```sh
npx wrangler pages deploy dist --project-name age-increment --branch main
```

Wrangler に渡すのは `dist` フォルダです。

## 手元で動かす

このREADMEがあるディレクトリで次のどちらかを実行します。

**Python 3 を使う場合**

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

[http://127.0.0.1:8000/](http://127.0.0.1:8000/) を開きます。

**Wrangler を使う場合**

```sh
npx wrangler pages dev dist
```

ターミナルに表示されるローカルURLを開きます。終了はどちらも Ctrl+C です。画像生成とクリップボード操作を確認する際は、ローカルサーバーまたはHTTPSで開いてください。

## 編集するファイル

| ファイル | 内容 |
| --- | --- |
| `dist/index.html` | 画面の構造、タイトル、説明文 |
| `dist/style.css` と `dist/bonus.css` | レイアウト、配色、スマホ向けの表示 |
| `dist/app.js` | 投稿文、年齢別の称号、リリースノート、ガチャ、X連携 |
| `dist/facts.js` | 年齢と経過日数の計算、豆知識、今年のクエスト |
| `dist/years.js` | 同い年の作品・サービス、新語・流行語、出典リンク |
| `dist/card.js` | バースデーカードの描画、PNG保存、画像コピー |
| `dist/*.svg` | ケーキ、背景、アイコンなどのドット絵 |
| `artwork.mjs` | SVGを生成する開発用スクリプト |
| `test.cjs` | 経過日数、うるう日、対象年、画像参照のテスト |
| `cloudflare-pages.zip` | 配布時点の `dist` の中身だけをまとめた初回公開用ZIP |

編集するのは `dist` 内のファイルです。ビルド工程はありません。ドット絵を作り直す場合だけ、Node.js で `node artwork.mjs` を実行してください。対象のSVGを上書きするため、直接編集したSVGがある場合は先に変更を退避してください。

## 動作確認と再デプロイ

Node.js があれば、プロジェクトのルートで次のテストを実行できます。配布時は Node.js 24 で確認しています。

```sh
node test.cjs
```

ブラウザでも次の動作を確認してください。

- 年齢を変えると日数、称号、同い年のデータが連動する。
- 年齢を隠すと、自動生成した投稿とカードから年齢・経過日数・生年が消える。
- 「カードを作る」から背景と名前を変え、1200×900のPNGを保存できる。
- Xの投稿画面を開き、プレビューの改行やハッシュタグが意図どおりに入る。テストでは送信せずに閉じる。

**更新時は、編集後の `dist` フォルダを使います。** 同梱のZIPは自動更新されません。Cloudflare Pages の対象プロジェクトで **Create a new deployment** を選び、まず Preview で確認し、公開時は Production に同じ内容をアップロードします。CLIの場合は前述の `pages deploy` を再実行します。

ZIPで再アップロードしたい場合は、次のコマンドで `dist` 直下から新しいZIPを作れます（macOS / Linux、Python 3）。

```sh
cd dist
python3 -m zipfile -c ../pages-update.zip *.html *.css *.js *.svg
cd ..
```

### 仕様と注意点

- 年齢だけを指定すると、端末の日付を誕生日として計算します。生年月日を指定すると、生まれた日を0日として当日までの経過日数を求めます。日数を公開すると生年月日を逆算できるため、必要に応じて「日数」を外してください。
- 入力した年齢・生年月日・名前はブラウザ内で処理します。ガチャの本番結果は日付ごとに同じタブの `sessionStorage` に保持します。本人確認やサーバーによる回数制限はありません。
- 「同い年」の収録範囲は1971〜2025年です。年によって項目数が異なります。新しい年を追加するときは `dist/years.js` の各データと出典、および `test.cjs` の検証範囲を更新します。
- Xの投稿ボタンは投稿文を入れた作成画面を開きます。画像は自動添付されないので、PNGを保存またはコピーしてX側で添付してください。クリップボードの対応状況はブラウザに依存します。

### 困ったとき

| 症状 | 確認すること |
| --- | --- |
| トップページが404になる | アップロードしたZIPの直下に `index.html` があるか確認します。 |
| 編集が反映されない | 初回公開用ZIPを再利用していないか、Production側のURLを見ているか確認します。 |
| ボタンや画像が動かない | `dist` の全ファイルをまとめてアップロードします。画像の保存は長押しや右クリックでも試せます。 |

### Cloudflare 公式ドキュメント

- [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [ローカルでの動作確認](https://developers.cloudflare.com/pages/functions/local-development/)
- [Pages のビルド設定](https://developers.cloudflare.com/pages/configuration/build-configuration/)
