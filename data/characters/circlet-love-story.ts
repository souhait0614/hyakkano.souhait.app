import type { Character, CharacterIdBase, DataEntries, DataId } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const circletLoveStoryCharactersEntries = [
  ['character_circlet_love_story_iohime', {
    name: { kanji: ['イオ姫'], hiragana: ['いおひめ'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: undefined,
    birthday: undefined,
    age: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_3',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_3',
    seiyuuAnimeIds: ['seiyuu_anime_naganawa_maria'],
  }],
  ['character_circlet_love_story_kamakuru', {
    name: { kanji: ['カマクル'], hiragana: ['かまくる'], shortNameIndex: undefined },
    anotherNames: undefined,
    nicknames: undefined,
    birthday: undefined,
    age: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_3',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_3',
    seiyuuAnimeIds: ['seiyuu_anime_kato_wataru'],
  }],
] as const satisfies DataEntries<CharacterIdBase<'circlet_love_story'>, Character>;

export type CircletLoveStoryCharacterId = DataId<typeof circletLoveStoryCharactersEntries>;

export const CIRCLET_LOVE_STORY_CHARACTERS: ReadonlyMap<CircletLoveStoryCharacterId, Character> = defineEntries(circletLoveStoryCharactersEntries);
