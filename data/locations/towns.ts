import type { DataEntries, DataId, Location, LocationIdBase } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

export const townsEntries = [
  ['location_town_sukisugi', {
    name: { kanji: '梳杉町', hiragana: 'すきすぎちょう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_1',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_1',
  }],
  ['location_town_kiraisugi', {
    name: { kanji: '木雷杉町', hiragana: 'きらいすぎちょう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_97',
    releaseOriginalMainVolumeId: 'volume_main_12',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
  }],
  ['location_town_futsuu', {
    name: { kanji: '不津宇町', hiragana: 'ふつうちょう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_97',
    releaseOriginalMainVolumeId: 'volume_main_12',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
  }],
  ['location_town_docherakakotokebasuki', {
    name: { kanji: '度血裸加戸家場酢木町', hiragana: 'どちらかといえばすきちょう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_97',
    releaseOriginalMainVolumeId: 'volume_main_12',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
  }],
  ['location_town_hondarake', {
    name: { kanji: '本鱈毛町', hiragana: 'ほんだらけちょう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_247',
    releaseOriginalMainVolumeId: 'volume_main_28',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
  }],
  // TODO: 駅名しか分かっていないので、一旦コメントアウトする
  // ['location_town_utukari', {
  //   name: { kanji: '宇津狩町', hiragana: 'うつかりちょう' },
  //   anotherNames: undefined,
  //   releaseOriginalMainEpisodeId: 'episode_main_247',
  //   releaseOriginalMainVolumeId: 'volume_main_28',
  //   releaseOriginalSpinoffEpisodeId: undefined,
  //   releaseAnimeSeasonId: undefined,
  //   releaseAnimeEpisodeId: undefined,
  // }],
] as const satisfies DataEntries<LocationIdBase<'town'>, Location>;

export type TownLocationId = DataId<typeof townsEntries>;

export const TOWNS: ReadonlyMap<TownLocationId, Location> = defineEntries(townsEntries);
