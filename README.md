# NEXCLEAN

法人向け清掃サービスを題材にした、架空企業のポートフォリオサイトです。HTML、CSS、JavaScriptで作った静的サイトで、掲載写真はAI生成のイメージです。

[NEXCLEANの公開サイト](https://yuta-webdev.github.io/portfolio-nexclean/)

## 手元で見る

1. エクスプローラーで `portfolio-nexclean` を開き、`index.html` をダブルクリックします。インストールやビルドは不要です。
2. ヘッダーの「サービス」「会社情報」から移動できます。ブラウザーのウィンドウを狭くすると、右上にメニューボタンが表示されます。
3. 「無料見積もりを依頼する」を押すと、固定の入力例が表示されます。「入力内容を確認する（デモ）」から確認と完了を試せます。このデモで個人情報の入力・送信・保存はできません。

## ファイル構成

| ファイル・フォルダ | 内容 |
| --- | --- |
| `index.html` | トップ |
| `service.html` | サービスとご利用の流れ |
| `contact.html` | 会社情報・お問い合わせデモ |
| `assets/css/styles.css` | 全ページのスタイル |
| `assets/js/main.js` | メニューと問い合わせデモ |
| `assets/images/`、`assets/icons/`、`assets/fonts/` | 写真、案内図、アイコン、フォント |
| `assets/licenses/` | 素材の出典とライセンス |

## 公開用ファイル

GitHub Pagesの公開元は `main` ブランチの `/(root)` です。3つのHTML、`assets/`、`.nojekyll`、このREADME、`.gitignore` をリポジトリのルートに配置します。引き継ぎ資料 `nexclean-handoff/` はローカル参照用で、`.gitignore` の除外対象です。

画像・案内図・アイコン・フォントの出典と利用条件は `assets/licenses/` に収録しています。
