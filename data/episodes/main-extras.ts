import type { DataEntries, DataId, Episode, EpisodeIdBase } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

// 単行本に収録された番外編。publishedAt は収録巻の発売日。
const mainExtraEpisodesEntries = [
  ['episode_main_extra_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: '恋太郎の初恋',
    publishedAt: [2020, 4, 17],
  }],
  ['episode_main_extra_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'おむね当てゲーム',
    publishedAt: [2020, 6, 19],
  }],
  ['episode_main_extra_3', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: '羽々里さんは甘えられたい',
    publishedAt: [2020, 9, 18],
  }],
  ['episode_main_extra_4', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: '芽衣と羽々里の出会い',
    publishedAt: [2020, 12, 18],
  }],
  ['episode_main_extra_5', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'こうしてモンスターは生まれた',
    publishedAt: [2021, 3, 18],
  }],
  ['episode_main_extra_6', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのみすでぃれくしょん',
    publishedAt: [2021, 6, 18],
  }],
  ['episode_main_extra_7', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: '撫子少女と壊滅的イングリッシュの目覚め',
    publishedAt: [2021, 9, 17],
  }],
  ['episode_main_extra_8_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: '恋太郎ファミリーの夏休み',
    publishedAt: [2021, 12, 17],
  }],
  ['episode_main_extra_8_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのせっしょう',
    publishedAt: [2021, 12, 17],
  }],
  ['episode_main_extra_9_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'おとぎの国の恋太郎ファミリー',
    publishedAt: [2022, 3, 18],
  }],
  ['episode_main_extra_9_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのふわふわ',
    publishedAt: [2022, 3, 18],
  }],
  ['episode_main_extra_10', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのとろとろ',
    publishedAt: [2022, 6, 17],
  }],
  ['episode_main_extra_11', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのかーいー／はじめてのぎんゆうしじん',
    publishedAt: [2022, 9, 16],
  }],
  ['episode_main_extra_12', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのおねえさま',
    publishedAt: [2022, 12, 19],
  }],
  ['episode_main_extra_13', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのぎゃんぶる＆いんしゅ',
    publishedAt: [2023, 3, 17],
  }],
  ['episode_main_extra_14', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのいひひ',
    publishedAt: [2023, 7, 19],
  }],
  ['episode_main_extra_15', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのさよなら',
    publishedAt: [2023, 10, 19],
  }],
  ['episode_main_extra_16', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのぶつりじゃたおせない',
    publishedAt: [2023, 11, 17],
  }],
  ['episode_main_extra_17', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのゆめ',
    publishedAt: [2024, 3, 18],
  }],
  ['episode_main_extra_18', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのきさい (のそのご)',
    publishedAt: [2024, 6, 19],
  }],
  ['episode_main_extra_19', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのばーろちくしょ',
    publishedAt: [2024, 9, 19],
  }],
  ['episode_main_extra_20', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのさみしぬ',
    publishedAt: [2024, 12, 18],
  }],
  ['episode_main_extra_21', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのめるへん',
    publishedAt: [2025, 3, 18],
  }],
  ['episode_main_extra_22', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのせんぱい',
    publishedAt: [2025, 6, 18],
  }],
  ['episode_main_extra_23', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのくつづくり',
    publishedAt: [2025, 9, 19],
  }],
  ['episode_main_extra_24_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのくぅ~ん',
    publishedAt: [2025, 12, 18],
  }],
  ['episode_main_extra_24_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'キツ太郎',
    publishedAt: [2025, 12, 18],
  }],
  ['episode_main_extra_25_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのともだち',
    publishedAt: [2026, 3, 18],
  }],
  ['episode_main_extra_25_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'きまの恩返し',
    publishedAt: [2026, 3, 18],
  }],
  ['episode_main_extra_27_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのついんてーる',
    publishedAt: [2026, 9, 17],
  }],
  ['episode_main_extra_27_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのびきびき',
    publishedAt: [2026, 9, 17],
  }],
  ['episode_main_extra_27_3', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'ウサギとカメ',
    publishedAt: [2026, 9, 17],
  }],
  ['episode_main_extra_28_1', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'はじめてのさむいぃ',
    publishedAt: [2026, 12, 17],
  }],
  ['episode_main_extra_28_2', {
    workId: 'work_main_hyakkano',
    label: '番外編',
    title: 'ビキビキな王子',
    publishedAt: [2026, 12, 17],
  }],
] as const satisfies DataEntries<EpisodeIdBase<'main_extra'>, Episode>;

export type MainExtraEpisodeId = DataId<typeof mainExtraEpisodesEntries>;

export const MAIN_EXTRA_EPISODES: ReadonlyMap<MainExtraEpisodeId, Episode> = defineEntries(mainExtraEpisodesEntries);
