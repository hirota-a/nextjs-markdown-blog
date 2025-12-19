<!-- README.md -->

<div id="top"></div>

## 使用技術一覧

<p style="display: inline">
  <img src="https://img.shields.io/badge/-Node.js-000000.svg?logo=node.js&style=for-the-badge">
  <img src="https://img.shields.io/badge/-Next.js-000000.svg?logo=next.js&style=for-the-badge">
  <img src="https://img.shields.io/badge/-TailwindCSS-000000.svg?logo=tailwindcss&style=for-the-badge">
  <img src="https://img.shields.io/badge/-React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB">
  <img src="https://img.shields.io/badge/-TypeScript-3178C6.svg?logo=typescript&style=for-the-badge&logoColor=white">
</p>

## 目次

1. [プロジェクトについて](#プロジェクトについて)
2. [環境](#環境)
3. [ディレクトリ構成](#ディレクトリ構成)
4. [開発環境構築](#開発環境構築)
5. [コマンド一覧](#コマンド一覧)


## プロジェクト名

Markdownファイルを用いたブログ構築

## プロジェクトについて

Next.js 15（App Router）と Tailwind CSS v4 を使用した、Markdownファイルを読み込んだの個人ブログです。
高速な表示速度と、開発者のメンテナンス性の高さを両立したテンプレートとして構築しています。


## 環境

| 言語・フレームワーク | バージョン |
| -------------------- | ---------- |
| Node.js              | 20.x 以上  |
| Next.js              | 15.x       |
| Tailwind CSS         | v4.0       |
| React                | 19.x       |


## ディレクトリ構成

.
├── app/                # ページ・レイアウト・グローバルスタイル
│   ├── posts/[slug]/   # 記事詳細ページ
│   ├── globals.css     # Tailwind v4 設定
│   └── layout.tsx      # 全体レイアウト・フォント設定
├── components/         # 再利用可能なUIコンポーネント (Header, Footer, PostCard等)
├── lib/                # 共通ロジック (Markdownの解析・ソート処理)
├── posts/              # 記事データ (Markdownファイル)
├── public/             # 静的ファイル (画像等)
├── .prettierrc         # コード整形ルール
└── eslint.config.mjs   # コード品質ルール


## 開発環境構築

1. リポジトリのクローン
```shell
git clone <あなたのリポジトリURL>
cd <プロジェクトディレクトリ名>
```

2. パッケージのインストール
```shell
npm install
```

3. 開発サーバーの起動
```shell
npm run dev
```
起動後、ブラウザで http://localhost:3000 にアクセスしてください。
