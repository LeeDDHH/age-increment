# GitHub に登録して Cloudflare Pages で公開する

この手順ではリポジトリ名を `age-increment`、本番ブランチを `main` とします。リポジトリを登録するだけなら、最初のステップで完了です。サイトの公開は後から設定できます。

## 1. GitHub に初回プッシュ

ZIPを展開し、`README.md`、`.gitignore`、`dist` が並ぶ `age-increment` ディレクトリでターミナルを開きます。新規リポジトリ用の手順です。すでにGitHubからクローンした場合はこの章を飛ばします。

```sh
git init -b main
git add .gitignore README.md DEPLOY.md artwork.mjs test.cjs dist
git status --short
git commit -m "Initial commit: Age Increment"
```

`git status` で `dist/index.html` と各アセットが含まれることを確認してください。Gitのユーザー名とメールアドレスはコミットの作成者として記録されます。

以下のAかBを選びます。

### A. GitHub CLI を使う

[GitHub CLI](https://cli.github.com/) を利用できる場合は、次のコマンドで非公開リポジトリを作成してプッシュできます。すでにログインしていれば最初の行は省略できます。

```sh
gh auth login
gh repo create age-increment --private --source=. --remote=origin --push
```

組織の下に作成する場合は `age-increment` を `組織名/age-increment` に変更します。ソースも公開する場合は `--private` を `--public` に変更してください。

### B. GitHub のWeb画面とGitを使う

1. [GitHub の新規作成画面](https://github.com/new) でリポジトリ名と公開範囲を設定します。
2. 初回の履歴が競合しないよう、README、.gitignore、ライセンスを自動追加せず空のリポジトリを作ります。
3. 表示されたリポジトリURLをコピーし、次の例のURL部分と置き換えます。HTTPSの認証を求められたら、設定済みのGitHub認証方法でログインします。

```sh
git remote add origin https://github.com/YOUR-ACCOUNT/age-increment.git
git push -u origin main
```

GitHubで `main` を開き、トップにREADMEが表示され、`dist/index.html` が存在すれば登録完了です。

## 2. Cloudflare Pages と連携

GitHubから自動デプロイする場合は、初回からGit連携でプロジェクトを作成します。Direct Uploadで作成したプロジェクトから移行する場合は、Git連携用に新しいPagesプロジェクトを作ります。

1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/) で **Workers & Pages** を開きます。
2. **Create application** から **Get started** または **Continue to Pages** に進み、**Import an existing Git repository** を選びます。
3. GitHub アカウントを接続し、対象の `age-increment` リポジトリへのアクセスを許可します。
4. プロジェクト名を決め、以下を設定します。ZIP展開時の親フォルダ名は入力しません。

| 項目 | 設定 |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | 空欄 |
| Build output directory | `dist` |
| Root directory | 空欄 |
| Environment variables | なし |

5. **Save and Deploy** を選びます。完了後、Cloudflareが表示したURLを開き、画面とカードの保存を確認します。

GitHubのコードの公開範囲と、Pagesで配信されるサイトの公開範囲は別です。静的サイトのHTML・CSS・JavaScriptは訪問者に配信されます。APIキーなどの秘密情報を `dist` に書き込まないでください。

## 3. 更新する

たとえば `dist/facts.js` の豆知識を変更した場合は、次のようにテストしてプッシュします。変更したファイルに応じて `git add` の対象を変えてください。

```sh
node test.cjs
git diff
git add dist/facts.js
git commit -m "Update birthday trivia"
git push
```

自動デプロイが有効な場合、`main` の更新は本番に反映されます。先に表示を確認する場合は、作業ブランチをプッシュし、Cloudflareのプレビューを確認してから `main` にマージします。

トップページが404になる場合は、ビルド出力が `dist` になっているか、GitHub上に `dist/index.html` があるかを確認してください。

## 公式ドキュメント

- [GitHub への既存コードの追加](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [GitHub CLI の gh repo create](https://cli.github.com/manual/gh_repo_create)
- [Cloudflare Pages の Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages の Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
