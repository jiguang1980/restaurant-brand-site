# 麻辣湯 Tokyo ブランドサイト

日本市場向けの餐飲ブランド公式サイトです。Next.js 15、TypeScript、Tailwind CSS、SQLite、Prisma ORMで構成されています。

## 機能

- 前台ページ: ホーム、メニュー、店舗一覧、お知らせ、会社概要、お問い合わせ
- 管理画面: 管理者ログイン、店舗CRUD、メニューCRUD、お知らせCRUD、会社概要編集、画像アップロード
- SEO: title、description、Open Graph
- DB: SQLite + Prisma migration
- レスポンシブ: モバイルファースト

## ディレクトリ構成

```text
app/
  admin/                 管理画面
  api/                   ログイン、ログアウト、画像アップロードAPI
  company/               会社概要
  contact/               お問い合わせ
  menu/                  メニュー
  news/                  お知らせ一覧・詳細
  stores/                店舗一覧
components/              UI、フォーム、管理ナビ
lib/                     Prisma、認証、Server Actions
prisma/
  migrations/            DBマイグレーションSQL
  schema.prisma          Prisma schema
  seed.ts                初期データ
public/
  images/                プレースホルダー画像
  uploads/               管理画面からのアップロード画像
```

## 必要環境

- Node.js 20以上
- npm
- Linux VPS、Xserver VPS、または一般的なNode.js対応サーバー

## セットアップ

```bash
npm install
cp .env.example .env
npx prisma migrate deploy
npx prisma db seed
npm run build
npm run start
```

開発環境では以下を使用できます。

```bash
npm run dev
```

## 環境変数

`.env.example` を `.env` にコピーして設定してください。

```env
DATABASE_URL="file:./dev.db"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="change-this-password"
ADMIN_SESSION_SECRET="replace-with-a-long-random-secret"
NEXT_PUBLIC_SITE_URL="https://example.com"
```

本番では `ADMIN_PASSWORD` と `ADMIN_SESSION_SECRET` を必ず強い値に変更してください。

## 管理画面

```text
/admin/login
```

`.env` の `ADMIN_EMAIL` と `ADMIN_PASSWORD` でログインします。

## 画像アップロード

管理画面からアップロードされた画像は `public/uploads` に保存されます。VPS運用ではアプリの再デプロイ時に削除されないよう、永続化ディレクトリとして扱ってください。

例:

```bash
mkdir -p /var/www/restaurant-brand-site/shared/uploads
ln -sfn /var/www/restaurant-brand-site/shared/uploads /var/www/restaurant-brand-site/current/public/uploads
```

## Xserver VPS / Linux 配備例

```bash
git clone <your-repository-url> restaurant-brand-site
cd restaurant-brand-site
npm install
cp .env.example .env
vi .env
npx prisma migrate deploy
npx prisma db seed
npm run build
PORT=3000 npm run start
```

常駐化する場合は `pm2` などを利用します。

```bash
npm install -g pm2
pm2 start npm --name restaurant-brand-site -- start
pm2 save
```

Nginxのリバースプロキシ例:

```nginx
server {
  listen 80;
  server_name example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## 注意

- お問い合わせフォームは画面のみ実装しています。メール送信、CRM、Googleフォーム等に接続して運用してください。
- SQLiteは小規模サイト向けです。多店舗・高頻度更新・複数管理者運用ではPostgreSQLへの移行を検討してください。
