---
name: data-entry
description: "data/ ディレクトリにデータを追加する。使用場面: 新しいキャラクター、彼女、声優、場所、作品、楽曲、話、単行本、アニメなどのエンティティを追加するとき。"
argument-hint: "エンティティの種類と名前 (例: 'girlfriend 百瀬百々', 'seiyuu 花澤香菜', 'song 大大大大大好きな君へ♡')"
---

# データエントリ追加

プロジェクトの型安全パターンに従い、`data/` ディレクトリに新しいエントリを追加する。

## 使用場面

- 新しい彼女キャラクターの追加
- 新しい声優の追加
- 新しい場所（学校、町）の追加
- 新しいキャラクター（作者、その他、ゴリラ同盟 等）の追加
- 新しい作品タイトル（本編、スピンオフ 等）の追加
- 新しい楽曲（アニメ主題歌、イメージソング 等）の追加
- 新しい用語（運命の人、組織名 等）の追加
- 新しい話（本編、番外編、スピンオフ）の追加
- 新しい単行本の追加
- アニメのシーズン・各話の追加

## データカテゴリ

| カテゴリ | ファイル | IDパターン | 型 |
|----------|----------|------------|----|
| 彼女 | `data/characters/girlfriends.ts` | `character_girlfriend_{姓}_{名}` | `GirlfriendCharacter` |
| 恋太郎 | `data/characters/rentaro.ts` | `character_rentaro_{姓}_{名}` | `Character` |
| 作者 | `data/characters/authors.ts` | `character_author_{姓}_{名}` | `Character` |
| その他 | `data/characters/others.ts` | `character_other_{名前}` | `Character` |
| ゴリラ同盟 | `data/characters/gorira-alliance.ts` | `character_gorira_{名前}` | `Character` |
| 声優 (アニメ) | `data/seiyuus/anime.ts` | `seiyuu_anime_{姓}_{名}` | `Seiyuu` |
| 声優 (ボイスドラマ) | `data/seiyuus/voice-drama.ts` | `seiyuu_voice_drama_{姓}_{名}` | `Seiyuu` |
| 学校 | `data/locations/schools.ts` | `location_school_{名前}` | `Location` |
| 町 | `data/locations/towns.ts` | `location_town_{名前}` | `Location` |
| 作品 (本編) | `data/works/main.ts` | `work_main_{slug}` | `Work` |
| 作品 (スピンオフ) | `data/works/spinoff.ts` | `work_spinoff_{slug}` | `Work` |
| 楽曲 (アニメ) | `data/songs/anime.ts` | `song_anime_{slug}` | `Song` |
| 楽曲 (イメージソング) | `data/songs/image-songs.ts` | `song_image_{slug}` | `Song` |
| 用語 | `data/terms/others.ts` | `term_other_{slug}` | `Term` |
| 本編の話 | `data/episodes/main.ts` | `episode_main_{n}` | `Episode` |
| 本編の番外編 | `data/episodes/main-extras.ts` | `episode_main_extra_{n}` | `Episode` |
| スピンオフの話 | `data/episodes/spinoff.ts` | `episode_spinoff_{n}` | `Episode` |
| スピンオフの番外編 | `data/episodes/spinoff-extras.ts` | `episode_spinoff_extra_{n}` | `Episode` |
| 単行本 | `data/volumes/main.ts` | `volume_main_{n}` | `Volume` |
| アニメシーズン | `data/anime/seasons.ts` | `anime_season_{n}` | `AnimeSeason` |
| アニメ各話 | `data/anime/episodes.ts` | `anime_episode_{n}` | `AnimeEpisode` |

## 手順

### 1. エンティティの種類を確認

引数から不明な場合はユーザーに確認:
- カテゴリは？（彼女、声優、場所 等）
- キャラクター名（漢字 + ひらがな）は？
- 誕生日、年齢、彼女番号（該当する場合）は？
- 登場情報（話ID、巻ID、アニメシーズンID/話ID）は？
- 話数表記（例: `第1話`、`番外編`）は？

**最新話の公開直後に作業することが多いため、Web検索は行わない。** 公開直後の情報は検索で裏取りできないため、調べる時間をかけず、ユーザーから与えられた情報のみでエントリを作成する。与えられていない項目は `undefined` にする。

### 2. キャラクターが参照する声優がいる場合、先に声優を追加

アニメ版は `data/seiyuus/anime.ts`、ボイスドラマ版は `data/seiyuus/voice-drama.ts` の適切な `#region` セクションに追加:

```typescript
['seiyuu_anime_{family}_{given}', {
  name: { kanji: ['姓', '名'], hiragana: ['せい', 'めい'] },
}],
```

### 3. データエントリを追加

該当ファイルのエントリ配列の**末尾**に新しいエントリを追加する。

#### キャラクター（彼女）テンプレート:

```typescript
['character_girlfriend_{family}_{given}', {
  name: { kanji: ['姓', '名'], hiragana: ['せい', 'めい'], shortNameIndex: 1 },
  anotherNames: undefined,
  nicknames: undefined,
  birthday: [month, day],
  age: number,
  releaseOriginalMainEpisodeId: 'episode_main_{n}' | undefined,
  releaseOriginalMainVolumeId: 'volume_main_{n}' | undefined,
  releaseOriginalSpinoffEpisodeId: 'episode_spinoff_{n}' | undefined,
  releaseAnimeSeasonId: 'anime_season_{n}' | undefined,
  releaseAnimeEpisodeId: 'anime_episode_{n}' | undefined,
  seiyuuAnimeIds: ['seiyuu_anime_...'],
  seiyuuVoiceDramaIds: ['seiyuu_voice_drama_...'], // 該当する場合のみ
  girlfriendNumber: number,
}],
```

#### キャラクター（一般）テンプレート:

```typescript
['character_{category}_{name}', {
  name: { kanji: ['姓', '名'], hiragana: ['せい', 'めい'], shortNameIndex: 1 | undefined },
  anotherNames: undefined,
  nicknames: undefined,
  birthday: [month, day] | undefined,
  age: number | undefined,
  releaseOriginalMainEpisodeId: 'episode_main_{n}' | undefined,
  releaseOriginalMainVolumeId: 'volume_main_{n}' | undefined,
  releaseOriginalSpinoffEpisodeId: 'episode_spinoff_{n}' | undefined,
  releaseAnimeSeasonId: 'anime_season_{n}' | undefined,
  releaseAnimeEpisodeId: 'anime_episode_{n}' | undefined,
  seiyuuAnimeIds: ['seiyuu_anime_...'] | undefined,
  seiyuuVoiceDramaIds: ['seiyuu_voice_drama_...'] | undefined, // 該当する場合のみ
}],
```

#### 場所テンプレート:

```typescript
['location_{category}_{name}', {
  name: { kanji: '名前', hiragana: 'なまえ' },
  anotherNames: [{ kanji: '別名', hiragana: 'べつめい' }] | undefined,
  releaseOriginalMainEpisodeId: 'episode_main_{n}' | undefined,
  releaseOriginalMainVolumeId: 'volume_main_{n}' | undefined,
  releaseOriginalSpinoffEpisodeId: 'episode_spinoff_{n}' | undefined,
  releaseAnimeSeasonId: 'anime_season_{n}' | undefined,
  releaseAnimeEpisodeId: 'anime_episode_{n}' | undefined,
}],
```

#### 作品テンプレート:

```typescript
['work_{main|spinoff}_{slug}', {
  name: { kanji: '作品名', hiragana: 'さくひんめい' },
  shortNames: [{ kanji: '通称', hiragana: 'つうしょう' }] | undefined,
  basedOnWorkId: 'work_main_{slug}' | undefined,
}],
```

#### 楽曲テンプレート:

```typescript
['song_{anime|image}_{slug}', {
  name: { kanji: '曲名', hiragana: 'きょくめい' },
  type: 'animeOpening' | 'animeEnding' | 'animeInsertSong' | 'imageSong',
  releaseAnimeSeasonId: 'anime_season_{n}' | undefined,
  releaseAnimeEpisodeId: 'anime_episode_{n}' | undefined,
  albumName: { kanji: 'アルバム名', hiragana: 'あるばむめい' } | undefined,
  artistName: string | undefined,
  artistCharacterIds: ['character_{...}'] | undefined,
  credits: {
    lyrics?: string,
    lyricsCooperation?: string,
    composition?: string,
    arrangement?: string,
  } | undefined,
}],
```

クレジットは曲によって有無が異なるため、存在する項目のみ記載する。

`artistName` は「恋太郎ファミリー」などのグループ名や、キャラクターデータを持たないアーティスト名（例: 岬なこ）に使用する。個別キャラクターが歌唱する場合は `undefined` にして `artistCharacterIds` のみを設定する。

#### 用語テンプレート:

```typescript
['term_other_{slug}', {
  name: { kanji: '用語', hiragana: 'ようご' },
  description: `「${TITLE}」に続く説明文`,
  releaseOriginalMainEpisodeId: 'episode_main_{n}' | undefined,
  releaseOriginalMainVolumeId: 'volume_main_{n}' | undefined,
  releaseOriginalSpinoffEpisodeId: 'episode_spinoff_{n}' | undefined,
  releaseAnimeSeasonId: 'anime_season_{n}' | undefined,
  releaseAnimeEpisodeId: 'anime_episode_{n}' | undefined,
}],
```

`description` には `「${TITLE}」` から始まる説明文を設定する（`TITLE` は `@data/meta` からimportする）。発売情報が未設定の用語は、設定されるまで常に辞書に含める。

#### 話テンプレート:

```typescript
['episode_{main|spinoff}_{n}', {
  workId: 'work_main_hyakkano' | 'work_spinoff_rentaro_family_no_family_no_nichijou',
  label: '第{n}話' | '番外編',
  title: '話タイトル' | undefined,
  publishedAt: [year, month, day] | undefined,
}],
```

- `label` は表示用の文字列。数値の話数は持たない。
- `publishedAt` は少年ジャンプ＋の公開日。未公開の話は `undefined`。
- 番外編は `episode_main_extra_*` / `episode_spinoff_extra_*` に追加する。単行本収録の番外編は収録巻の発売日を `publishedAt` とする。

#### 単行本テンプレート:

```typescript
['volume_main_{n}', {
  workId: 'work_main_hyakkano',
  label: '第{n}巻',
  title: `${TITLE} {n}`,
  publishedAt: [year, month, day] | undefined,
  isbn: '978-...' | undefined,
  episodeIds: ['episode_main_...'] | undefined,
}],
```

- `episodeIds` には収録話のIDを収録順に並べる。未収録話は含めない。

#### アニメシーズン・各話テンプレート:

```typescript
['anime_season_{n}', {
  workId: 'work_main_hyakkano',
  label: '第{n}期',
  startDate: [year, month, day] | undefined,
  endDate: [year, month, day] | undefined,
}],
['anime_episode_{n}', {
  seasonId: 'anime_season_{n}',
  label: '第{n}話',
  title: 'サブタイトル' | undefined,
  airedAt: [year, month, day] | undefined,
}],
```

### 4. IME辞書の更新履歴を更新

`src/features/ime-dict/updateLogs.ts` の `IME_DICT_UPDATE_LOGS`（IME辞書ページの更新履歴）に、今回の追加を反映する:

- **日時**: 作業日（データ追加日）に更新する
- **話数**: 今回カバーした最新話に更新する（例: `${TITLE_SPINOFF} 第11話までに登場した用語に対応`）
- **並び順**: 配列は新しい順（降順）で並べる。更新したエントリはリストの先頭へ移動する

```typescript
const updateLogs: UpdateLog[] = [
  { date: [2026, 11, 12], description: `${TITLE_SPINOFF} 第11話までに登場した用語に対応` },
  // ...既存のエントリ
];
```

話数・巻数・アニメの区切りごとに1エントリを維持する運用のため、同種の既存エントリがある場合は新しい行を増やさず、そのエントリの日時と話数を書き換える。

### 5. 検証

`pnpm lint:typescript` を実行して型チェックが通ることを確認する。

### 6. コミット

検証が通ったら、データファイルと更新履歴をまとめてコミットする。コミットメッセージは既存の履歴に合わせて以下の形式にする:

- キャラクター追加: `{作品名} 第{n}話に登場したキャラクターに対応`
  - 例: `恋太郎ファミリーの日常 第11話に登場したキャラクターに対応`
  - 本編は作品名を `本編` にする（例: `本編 第258話に登場したキャラクターに対応`）
- 用語追加: `{作品名} 第{n}話までに登場した用語に対応`
  - 例: `本編 第258話までに登場した用語に対応`

作品名は `TITLE_SPINOFF` などの表示名を使う。

## 重要ルール

- **ID**: ローマ字のsnake_caseを使用。姓→名の順。
- **名前配列**: 各要素 = 1単語/パーツ。`kanji: ['花園', '羽香里']` であり `kanji: ['花園羽香里']` ではない。
- **shortNameIndex**: 短縮表示名として使う名前配列のインデックス（通常 `1` で名前部分、短縮名がない場合は `undefined`）。
- **省略ではなくundefined**: オプショナルなフィールドは省略せず明示的に `undefined` を設定する。
- **順序**: 配列の末尾に追加。彼女の場合は girlfriendNumber 順を維持。
- **声優参照**: `seiyuuAnimeIds` は `data/seiyuus/anime.ts`、`seiyuuVoiceDramaIds` は `data/seiyuus/voice-drama.ts` に存在するIDを参照すること。ボイスドラマ声優は該当するキャラクターのみ設定する（省略可）。
- **登場話・巻はID参照**: `releaseOriginalMainEpisodeId` / `releaseOriginalMainVolumeId` / `releaseOriginalSpinoffEpisodeId` / `releaseAnimeSeasonId` / `releaseAnimeEpisodeId` を使用する。数値の話数・巻数フィールドは存在しない。
- **番外編の参照**: 小数点表記だった番外編は `episode_main_extra_*` として登録し、登場話として参照する（例: 第41.5話 → `episode_main_extra_5`）。
- **公開日**: `Episode.publishedAt` は少年ジャンプ＋の公開日。未公開の話は `undefined` にする。ジャンプ＋公開判定は当面この有無で行うため、未公開話を追加するときは `publishedAt` を入れない。
- **話数表記**: `Episode.label` / `Volume.label` / `AnimeEpisode.label` は表示用の任意文字列（例: `第1話`, `番外編`, `第1巻`, `第1期`）。数値に変換できることを前提にしない。
- **自動更新PR**: 話データの自動更新PR（`automation/episodes-*`）が開いている場合は、そのPRブランチで該当話の用語・キャラクターを追加してコミットし、PRを取り込む。
- **重複ID**: データの公開には `defineEntries` を使用する。同じコレクション内でIDが重複すると実行時にエラーになる。
- **型安全性**: ファイル末尾の `as const satisfies DataEntries<...>` により、TypeScriptが構造エラーを検出する。
