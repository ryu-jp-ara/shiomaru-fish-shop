# 漁師直営 鮮魚 潮丸（しおまる）公式ホームページ

現役の漁師が開店する鮮魚店向けの静的Webサイト（HTML / CSS / JavaScript）です。

## ファイル構成

- `index.html` — ページ本体・各セクションの内容
- `style.css` — デザイン・配色・レスポンシブレイアウト
- `script.js` — モバイルメニュー、本日の水揚げフィルター、予約フォームの仮送信処理
- `images/` — サイト用写真
  - `hero-catch.jpg` — 朝獲れ鮮魚カウンター
  - `harbor.jpg` — 朝焼けの漁港
  - `sashimi.jpg` — お刺身盛り合わせ
  - `shop.jpg` — 店舗外観

## 実店舗情報に差し替える箇所

公開前に `index.html` 内の以下を実際の情報へ書き換えてください。

1. 屋号・ロゴ表記（現在は「漁師直営 鮮魚 潮丸」）
2. 開店日・お知らせ内容
3. 本日の水揚げ（魚種・価格・説明）
4. 盛り合わせ・セット内容と価格
5. 住所・営業時間・定休日・電話番号・駐車場・お支払い方法
6. `images/` 内の写真（実際の写真に差し替え）
7. お取り置き・ご予約フォーム（現在はデモ表示。電話のみ、または LINE公式アカウント・Googleフォーム・Formspree 等との連携推奨）

## GitHub Pages で公開する手順

1. GitHub リポジトリの **Settings** → **Pages** を開く
2. **Build and deployment** の **Source** を `Deploy from a branch` にする
3. **Branch** を `main` / `/ (root)` に設定して **Save** を押す
4. 数分後に `https://ryu-jp-ara.github.io/shiomaru-fish-shop/` で閲覧できるようになります
