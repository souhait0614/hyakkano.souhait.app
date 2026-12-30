import type { ReleasedLevel } from '@/types/ReleasedLevel';

import type { ImeDictGenerateOptionsInput } from './schemas';

export const releasedLevelLabels = {
  anime: 'TVアニメ',
  comics: 'コミックス',
  jumpPlus: '少年ジャンプ＋',
  youngJump: '週刊ヤングジャンプ',
} as const satisfies Record<ReleasedLevel, string>;

export const generateOptionsKeyLabels = {
  title: '作品タイトル（スピンオフ作品を含む）',
  songs: 'アニメ楽曲（イメージソングを含む）',
  terms: 'その他の用語',
  characterRentaro: '恋太郎',
  characterGirlfriends: '彼女',
  characterAuthors: '作者',
  characterCircletLoveStory: '王冠恋物語の登場キャラクター',
  characterGoriraAlliance: '呉莉羅連合の関係者',
  characterJurassicHighSchoolBaseballTeam: '寿裸漆区高校女子野球部の関係者',
  characterPeppePentaro: 'ペペペのペン太郎の登場キャラクター',
  characterOthers: 'その他のキャラクター',
  seiyuusAnime: 'キャラクターの担当声優（TVアニメ）',
  seiyuusVoiceDrama: 'キャラクターの担当声優（ボイスドラマ）',
  schools: '登場する学校',
  towns: '登場する町',
} as const satisfies Record<keyof Omit<ImeDictGenerateOptionsInput, 'releasedLevel'>, string>;
