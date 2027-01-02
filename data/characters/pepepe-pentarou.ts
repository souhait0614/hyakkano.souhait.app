import type { Character, CharacterIdBase, DataEntries, DataId } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

// NOTE: https://100kanojo.fandom.com/wiki/Pentarou
const pepepePentarouCharactersEntries = [
  ['character_pepepe_pentarou_pentarou', {
    name: { kanji: ['ペン太郎'], hiragana: ['ぺんたろう'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: undefined,
    birthday: undefined,
    age: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_29',
    releaseOriginalMainVolumeId: 'volume_main_4',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_2',
    releaseAnimeEpisodeId: 'anime_episode_16',
    seiyuuAnimeIds: undefined,
  }],
  ['character_pepepe_pentarou_kajikimaguronosuke', {
    name: { kanji: ['カジキマグロ之助'], hiragana: ['かじきまぐろのすけ'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: undefined,
    birthday: undefined,
    age: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_91',
    releaseOriginalMainVolumeId: 'volume_main_11',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
    seiyuuAnimeIds: undefined,
  }],
  ['character_pepepe_pentarou_samezaemon', {
    name: { kanji: ['サメ左衛門'], hiragana: ['さめざえもん'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: undefined,
    birthday: undefined,
    age: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_91',
    releaseOriginalMainVolumeId: 'volume_main_11',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
    seiyuuAnimeIds: undefined,
  }],
] as const satisfies DataEntries<CharacterIdBase<'pepepe_pentarou'>, Character>;

export type PepepePentarouCharacterId = DataId<typeof pepepePentarouCharactersEntries>;

export const PEPEPE_PENTAROU_CHARACTERS: ReadonlyMap<PepepePentarouCharacterId, Character> = defineEntries(pepepePentarouCharactersEntries);
