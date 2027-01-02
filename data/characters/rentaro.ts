import type { Character, CharacterIdBase, DataEntries, DataId } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const rentaroCharactersEntries = [
  ['character_rentaro_aijou_rentaro', {
    name: { kanji: ['愛城', '恋太郎'], hiragana: ['あいじょう', 'れんたろう'], shortNameIndex: 1 },
    anotherNames: undefined,
    nicknames: undefined,
    birthday: [5, 1],
    age: 16,
    releaseOriginalMainEpisodeId: 'episode_main_1',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: 'episode_spinoff_9',
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_1',
    seiyuuAnimeIds: ['seiyuu_anime_kato_wataru'],
    variants: [
      ['zerosai', {
        variantName: { kanji: ['0歳'], hiragana: ['ぜろさい'] },
        anotherNames: undefined,
        nicknames: undefined,
        age: 0,
        releaseOriginalMainEpisodeId: 'episode_main_1',
        releaseOriginalMainVolumeId: 'volume_main_1',
        releaseOriginalSpinoffEpisodeId: undefined,
        releaseAnimeSeasonId: 'anime_season_1',
        releaseAnimeEpisodeId: 'anime_episode_1',
        seiyuuAnimeIds: ['seiyuu_anime_amami_yurina'],
      }],
    ],
  }],
] as const satisfies DataEntries<CharacterIdBase<'rentaro'>, Character>;

export type RentaroCharacterId = DataId<typeof rentaroCharactersEntries>;

export const RENTARO_CHARACTERS: ReadonlyMap<RentaroCharacterId, Character> = defineEntries(rentaroCharactersEntries);
