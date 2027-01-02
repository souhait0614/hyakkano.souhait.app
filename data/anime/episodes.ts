import type { AnimeEpisode, AnimeEpisodeIdBase, DataEntries, DataId } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const animeEpisodesEntries = [
  ['anime_episode_1', {
    seasonId: 'anime_season_1',
    label: '第1話',
    title: '君のことが大大大大大好きな2人の彼女（あと98人）',
    airedAt: [2023, 10, 8],
  }],
  ['anime_episode_2', {
    seasonId: 'anime_season_1',
    label: '第2話',
    title: 'はじめてのチュウ',
    airedAt: [2023, 10, 15],
  }],
  ['anime_episode_3', {
    seasonId: 'anime_season_1',
    label: '第3話',
    title: '無口な姫と騎士と武士',
    airedAt: [2023, 10, 22],
  }],
  ['anime_episode_4', {
    seasonId: 'anime_season_1',
    label: '第4話',
    title: 'いちゃいちゃ回と思いきや',
    airedAt: [2023, 10, 29],
  }],
  ['anime_episode_5', {
    seasonId: 'anime_season_1',
    label: '第5話',
    title: '効率的な彼女',
    airedAt: [2023, 11, 5],
  }],
  ['anime_episode_6', {
    seasonId: 'anime_season_1',
    label: '第6話',
    title: '皆大好き水着回',
    airedAt: [2023, 11, 12],
  }],
  ['anime_episode_7', {
    seasonId: 'anime_season_1',
    label: '第7話',
    title: 'はじめましてのお薬少女',
    airedAt: [2023, 11, 19],
  }],
  ['anime_episode_8', {
    seasonId: 'anime_season_1',
    label: '第8話',
    title: 'キスゾンビ♡パニック',
    airedAt: [2023, 11, 26],
  }],
  ['anime_episode_9', {
    seasonId: 'anime_season_1',
    label: '第9話',
    title: '愛と魂をかけた聖戦',
    airedAt: [2023, 12, 3],
  }],
  ['anime_episode_10', {
    seasonId: 'anime_season_1',
    label: '第10話',
    title: 'ラブミッション：インポッシブル',
    airedAt: [2023, 12, 10],
  }],
  ['anime_episode_11', {
    seasonId: 'anime_season_1',
    label: '第11話',
    title: 'この命にかえても',
    airedAt: [2023, 12, 17],
  }],
  ['anime_episode_12', {
    seasonId: 'anime_season_1',
    label: '第12話',
    title: '君のことが大大大大大好きな100人の彼女（あと94人）',
    airedAt: [2023, 12, 24],
  }],
  ['anime_episode_13', {
    seasonId: 'anime_season_2',
    label: '第13話',
    title: '彼（カノ）の名は。',
    airedAt: [2025, 1, 12],
  }],
  ['anime_episode_14', {
    seasonId: 'anime_season_2',
    label: '第14話',
    title: '開幕！ 激闘！ 決着！ フードファイトフェスティバル',
    airedAt: [2025, 1, 19],
  }],
  ['anime_episode_15', {
    seasonId: 'anime_season_2',
    label: '第15話',
    title: 'メイドさんは見えてる？',
    airedAt: [2025, 1, 26],
  }],
  ['anime_episode_16', {
    seasonId: 'anime_season_2',
    label: '第16話',
    title: 'ぬれぬれメイドパーティー',
    airedAt: [2025, 2, 2],
  }],
  ['anime_episode_17', {
    seasonId: 'anime_season_2',
    label: '第17話',
    title: 'アスリートは基本ドM',
    airedAt: [2025, 2, 9],
  }],
  ['anime_episode_18', {
    seasonId: 'anime_season_2',
    label: '第18話',
    title: '君のホームランに誓う',
    airedAt: [2025, 2, 16],
  }],
  ['anime_episode_19', {
    seasonId: 'anime_season_2',
    label: '第19話',
    title: 'カラオケ・クライシス',
    airedAt: [2025, 2, 23],
  }],
  ['anime_episode_20', {
    seasonId: 'anime_season_2',
    label: '第20話',
    title: '美しきものたち',
    airedAt: [2025, 3, 2],
  }],
  ['anime_episode_21', {
    seasonId: 'anime_season_2',
    label: '第21話',
    title: '髪のみぞ知る世界',
    airedAt: [2025, 3, 9],
  }],
  ['anime_episode_22', {
    seasonId: 'anime_season_2',
    label: '第22話',
    title: 'かくれんボーイミーツガール',
    airedAt: [2025, 3, 16],
  }],
  ['anime_episode_23', {
    seasonId: 'anime_season_2',
    label: '第23話',
    title: '失われしツンデレ',
    airedAt: [2025, 3, 23],
  }],
  ['anime_episode_24', {
    seasonId: 'anime_season_2',
    label: '第24話',
    title: '君のことが大大大大大しゅきな100人の彼女（あと89人）',
    airedAt: [2025, 3, 30],
  }],
  ['anime_episode_25', {
    seasonId: 'anime_season_3',
    label: '第25話',
    title: 'いとこの彼女',
    airedAt: [2026, 7, 5],
  }],
  ['anime_episode_26', {
    seasonId: 'anime_season_3',
    label: '第26話',
    title: '知与ちゃんのファミリー指導',
    airedAt: [2026, 7, 12],
  }],
  ['anime_episode_27', {
    seasonId: 'anime_season_3',
    label: '第27話',
    title: '国語教師はブロンドヘア',
    airedAt: [2026, 7, 19],
  }],
  ['anime_episode_28', {
    seasonId: 'anime_season_3',
    label: '第28話',
    title: 'アイドル伝説恋太郎ファミリー',
    airedAt: [2026, 7, 26],
  }],
  ['anime_episode_29', {
    seasonId: 'anime_season_3',
    label: '第29話',
    title: '優敷さんの園芸部ツアー',
    airedAt: [2026, 8, 2],
  }],
  ['anime_episode_30', {
    seasonId: 'anime_season_3',
    label: '第30話',
    title: '紅葉ちゃんのもみもみフェスティバル',
    airedAt: [2026, 8, 9],
  }],
  ['anime_episode_31', {
    seasonId: 'anime_season_3',
    label: '第31話',
    title: '一寸凪乃師と楠莉バニアファミリー',
    airedAt: [2026, 8, 16],
  }],
  ['anime_episode_32', {
    seasonId: 'anime_season_3',
    label: '第32話',
    title: '楠莉先輩のおばあさん',
    airedAt: [2026, 8, 23],
  }],
  ['anime_episode_33', {
    seasonId: 'anime_season_3',
    label: '第33話',
    title: '水着本気温泉地獄めぐりのち天国',
    airedAt: [2026, 8, 30],
  }],
  ['anime_episode_34', {
    seasonId: 'anime_season_3',
    label: '第34話',
    title: 'くっころ彼女',
    airedAt: [2026, 9, 6],
  }],
  ['anime_episode_35', {
    seasonId: 'anime_season_3',
    label: '第35話',
    title: 'こどもも、おとなも、おねーさんも、おかーさんも。',
    airedAt: [2026, 9, 13],
  }],
  ['anime_episode_36', {
    seasonId: 'anime_season_3',
    label: '第36話',
    title: '俺の大大大大大好きな17人の彼女（あと83人）',
    airedAt: [2026, 9, 20],
  }],
] as const satisfies DataEntries<AnimeEpisodeIdBase, AnimeEpisode>;

export type AnimeEpisodeId = DataId<typeof animeEpisodesEntries>;

export const ANIME_EPISODES: ReadonlyMap<AnimeEpisodeId, AnimeEpisode> = defineEntries(animeEpisodesEntries);
