# AGENTS.md

`nalab.dev`（Next.js 16 + React 19 + Bun + Turborepo モノレポ）で作業するエージェントの規約。

## 構成

- `apps/web`: Next.js 16.3.0 アプリ（`@workspace/web`）。Next.js が自動管理する `apps/web/AGENTS.md` は消さない。Next.js の API を触る前に `apps/web/node_modules/next/dist/docs/` を確認する。
- `packages/ui`: 共有 UI ユーティリティ（`@workspace/ui`）
- `packages/eslint-config`, `packages/typescript-config`: 共有設定

## コマンド

- インストール: `bun install`（検証・CI は `bun install --frozen-lockfile`）
- 開発サーバー: `bun run dev`（`http://localhost:3000`）
- Lint: `bun run lint`（`apps/web` は `eslint . --max-warnings 0`）
- 型チェック: `bun run typecheck`（`tsc --noEmit`）
- ビルド: `bun run build`
- 本番起動確認: `bun run start`

※ ルート `package.json` に `test` スクリプトは未定義。存在しないコマンドを推測して実行しない。

## 作業の進め方

- 変更は小さく、目的を1つにする。`main` へ直接 push しない（PR でレビュー・マージ）。
- まずゴールを1文で言い直し、最小の変更で達成する。
- 仕様・API・バージョン差は推測せず、公式ドキュメントや `apps/web/node_modules/next/dist/docs/` で確かめる。
- 失敗したら上からパッチを重ねず、原因を探す。同じエラーが2回続いたら止まってログと仮説を残す。

## 品質

- 使われないコード（dead code）、到達しない分岐、未使用の import・変数・ファイルを残さない。
- 「なぜそうしたか」を言い訳するコメントは書かない。コードで意図が伝わるようにし、必要なのは外から見えない制約や理由があるときだけ。
- 既存の Tailwind CSS 4 / TypeScript / ESLint 設定に合わせる。

## 検証（必須）

- 「動くはず」で完了にしない。PR 前に `.grok/skills/verify/SKILL.md` に沿って Lint・型チェック・ビルド・起動確認を実行し、コマンドと出力の要点を報告する。
- 確かめられなかった項目は、確かめられなかった理由とあわせて明記する。

## セキュリティ（Vault ルール）

- 秘密情報（API キー、パスワード、トークン、cookie、認証情報）は Vault / 1Password で管理し、コード・ログ・チャット・コミットに出さない。
- `.env*`、`*.pem`、`*.key`、cookie ファイル、`~/.ssh/*`、`~/.aws/*` を読まない・出力しない。
- `production` / `prod` / `deploy` / `release` を含むコマンド、`git push --force`、`git reset --hard`、大量削除は承認なしに実行しない。
- 公開・投稿・送信・購入は、本人の明示的な OK なしに行わない。

## モデルと使用量

- クラウドエージェントは `grok-4.7` を使い、fast mode はオフ（`{"fast": "false"}`）。fast 系モデルは使わない。
- 複数モデルの並列レビュー（arena / panel）は、NATSUKI さんが明示的に頼んだときだけ使う。
