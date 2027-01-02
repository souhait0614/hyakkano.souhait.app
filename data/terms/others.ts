import { TITLE } from '@data/meta';

import type { DataEntries, DataId, Term, TermIdBase } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const otherTermsEntries = [
  ['term_other_unmei_no_hito', {
    name: { kanji: '運命の人', hiragana: 'うんめいのひと' },
    description: `「${TITLE}」において人がこの世に生まれた時に定められる“最高の恋愛パートナー”`,
    releaseOriginalMainEpisodeId: 'episode_main_1',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_1',
  }],
  ['term_other_circlet_love_story', {
    name: { kanji: '王冠恋物語', hiragana: 'さーくれっとらぶすとーりー' },
    description: `「${TITLE}」に登場する小説`,
    releaseOriginalMainEpisodeId: 'episode_main_3',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_3',
  }],
  ['term_other_gorira_rengo', {
    name: { kanji: '呉莉羅連合', hiragana: 'ごりられんごう' },
    description: `「${TITLE}」に登場する暴走族`,
    releaseOriginalMainEpisodeId: 'episode_main_14',
    releaseOriginalMainVolumeId: 'volume_main_2',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_9',
  }],
  ['term_other_rentaro_family', {
    name: { kanji: '恋太郎ファミリー', hiragana: 'れんたろうふぁみりー' },
    description: `「${TITLE}」において愛城恋太郎とその彼女たち全員をまとめて指す呼称`,
    releaseOriginalMainEpisodeId: 'episode_main_14',
    releaseOriginalMainVolumeId: 'volume_main_2',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_9',
  }],
  ['term_other_pepepe_no_pentarou', {
    name: { kanji: 'ペペペのペン太郎', hiragana: 'ぺぺぺのぺんたろう' },
    description: `「${TITLE}」に登場するTVアニメ`,
    releaseOriginalMainEpisodeId: 'episode_main_75',
    releaseOriginalMainVolumeId: 'volume_main_9',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_3',
    releaseAnimeEpisodeId: 'anime_episode_32',
  }],
  ['term_other_honki_group', {
    name: { kanji: '本気グループ', hiragana: 'ほんきぐるーぷ' },
    description: `「${TITLE}」に登場する企業グループ`,
    releaseOriginalMainEpisodeId: 'episode_main_77',
    releaseOriginalMainVolumeId: 'volume_main_9',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_3',
    releaseAnimeEpisodeId: 'anime_episode_33',
  }],
] as const satisfies DataEntries<TermIdBase<'other'>, Term>;

export type OtherTermId = DataId<typeof otherTermsEntries>;

export const OTHER_TERMS: ReadonlyMap<OtherTermId, Term> = defineEntries(otherTermsEntries);
