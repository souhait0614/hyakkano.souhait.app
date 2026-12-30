import type { Character, CharacterIdBase, DataEntries, DataId } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const authorCharactersEntries = [
  ['character_author_nakamura_rikito', {
    name: { kanji: ['中村', '力斗'], hiragana: ['なかむら', 'りきと'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: [
      { kanji: ['中村先生'], hiragana: ['なかむらせんせい'] },
      { kanji: ['力斗お兄ちゃん'], hiragana: ['りきとおにいちゃん'] },
    ],
    birthday: [5, 31],
    age: undefined,
    releaseOriginalMainEpisodeId: undefined,
    releaseOriginalMainVolumeId: undefined,
    releaseOriginalSpinoffEpisodeId: 'episode_spinoff_1',
    releaseAnimeSeasonId: 'anime_season_2',
    releaseAnimeEpisodeId: 'anime_episode_22',
    seiyuuAnimeIds: undefined,
  }],
  ['character_author_nozawa_yukiko', {
    name: { kanji: ['野澤', 'ゆき子'], hiragana: ['のざわ', 'ゆきこ'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: [
      { kanji: ['野澤先生'], hiragana: ['のざわせんせい'] },
      { kanji: ['ゆき子お姉ちゃん'], hiragana: ['ゆきこおねえちゃん'] },
    ],
    birthday: [4, 17],
    age: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_69',
    releaseOriginalMainVolumeId: 'volume_main_9',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_3',
    releaseAnimeEpisodeId: 'anime_episode_30',
    seiyuuAnimeIds: ['seiyuu_anime_nozawa_masako'],
  }],
] as const satisfies DataEntries<CharacterIdBase<'author'>, Character>;

export type AuthorCharacterId = DataId<typeof authorCharactersEntries>;

export const AUTHOR_CHARACTERS: ReadonlyMap<AuthorCharacterId, Character> = defineEntries(authorCharactersEntries);
