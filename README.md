# hyakkano.souhait.app

100カノ関連のツール置き場

## 環境変数

`.env.example` を参考に `.env` ファイルを作成してください。

| 変数名                | 説明                                                  |
| --------------------- | ----------------------------------------------------- |
| `SITE_URL`            | サイトのベースURL (`astro.config.ts` の `site` に使用) |
| `GOOGLE_CALENDAR_IDS` | Google Calendar の公開カレンダーID（JSON形式）        |

## GitHub Secrets

Google Calendar 同期ワークフローと恋太郎ファミリー名前一覧アップロードワークフローは、次のSecretsを使用します。

| Secret名                     | 説明                                    |
| ---------------------------- | --------------------------------------- |
| `GOOGLE_SERVICE_ACCOUNT_KEY` | Google Cloud サービスアカウントのJSON鍵 |
| `CLOUDFLARE_API_TOKEN`       | R2へのオブジェクト書き込み権限を持つAPIトークン |

## GitHub Variables

Google Calendar 同期ワークフローと恋太郎ファミリー名前一覧アップロードワークフローは、次のVariablesを使用します。

| 変数名                   | 説明                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `SITE_HOSTNAME`          | サイトのホスト名                                                                             |
| `GOOGLE_CALENDAR_IDS`    | `releasedLevel_type` をキーとしたカレンダーIDのJSONオブジェクト                              |
| `CLOUDFLARE_ACCOUNT_ID`  | CloudflareアカウントID                                                                       |
| `R2_BUCKET_NAME`         | 恋太郎ファミリー名前一覧のテキストファイルを格納するR2バケット名（例: `yomutalk-assets`）     |
| `R2_UPLOAD_PATH`         | R2バケット内のアップロード先パス（例: `novel/aozora-text`）                                  |

恋太郎ファミリー名前一覧ワークフロー([.github/workflows/sync-yomutalk-rentaro-family-names.yaml](.github/workflows/sync-yomutalk-rentaro-family-names.yaml))は、`data/characters/**` または `data/meta.ts` の変更を契機に登場範囲別のテキストファイルを生成し、`R2_BUCKET_NAME` バケットの `R2_UPLOAD_PATH` 配下へ以下のファイル名で配置します。

- `rentaro-family-names-anime.txt`
- `rentaro-family-names-comics.txt`
- `rentaro-family-names-jump-plus.txt`
- `rentaro-family-names-young-jump.txt`

### GOOGLE_CALENDAR_IDS の例

```json
{
  "anime_GIRLFRIEND": "xxxxxxxx@group.calendar.google.com",
  "comics_GIRLFRIEND": "xxxxxxxx@group.calendar.google.com",
  "jumpPlus_GIRLFRIEND": "xxxxxxxx@group.calendar.google.com",
  "youngJump_GIRLFRIEND": "xxxxxxxx@group.calendar.google.com",
  "all_RENTARO": "xxxxxxxx@group.calendar.google.com",
  "all_AUTHOR": "xxxxxxxx@group.calendar.google.com"
}
```
