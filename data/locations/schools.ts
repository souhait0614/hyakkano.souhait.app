import type { DataEntries, DataId, Location, LocationIdBase } from '@/types/Data';
import { defineEntries } from '@/utils/dataEntries';

const schoolsEntries = [
  ['location_school_ohananomitsu_high', {
    name: { kanji: 'お花の蜜大学附属高等学校', hiragana: 'おはなのみつだいがくふぞくこうとうがっこう' },
    anotherNames: [
      { kanji: 'お花の蜜高校', hiragana: 'おはなのみつこうこう' },
      { kanji: 'お花高', hiragana: 'おはなこう' },
      { kanji: 'お花の蜜学園高等部', hiragana: 'おはなのみつがくえんこうとうぶ' },
    ],
    releaseOriginalMainEpisodeId: 'episode_main_1',
    releaseOriginalMainVolumeId: 'volume_main_1',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_1',
    releaseAnimeEpisodeId: 'anime_episode_1',
  }],
  ['location_school_ohananomitsu_middle', {
    name: { kanji: 'お花の蜜大学附属中学校', hiragana: 'おはなのみつだいがくふぞくちゅうがっこう' },
    anotherNames: [
      { kanji: 'お花の蜜中学校', hiragana: 'おはなのみつちゅうがっこう' },
      { kanji: 'お花中', hiragana: 'おはなちゅう' },
      // NOTE: https://twitter.com/hyakkano/status/1658125167808196608
      { kanji: 'お花の蜜学園中等部', hiragana: 'おはなのみつがくえんちゅうとうぶ' },
    ],
    releaseOriginalMainEpisodeId: 'episode_main_24',
    releaseOriginalMainVolumeId: 'volume_main_4',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_2',
    releaseAnimeEpisodeId: 'anime_episode_13',
  }],
  ['location_school_jurassic_high_shool', {
    name: { kanji: '寿裸漆区高校', hiragana: 'じゅらしっくこうこう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_34',
    releaseOriginalMainVolumeId: 'volume_main_5',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_2',
    releaseAnimeEpisodeId: 'anime_episode_18',
  }],
  ['location_school_mirei_middle', {
    name: { kanji: '美玲中学校', hiragana: 'みれいちゅうがっこう' },
    anotherNames: undefined,
    releaseOriginalMainEpisodeId: 'episode_main_40',
    releaseOriginalMainVolumeId: 'volume_main_5',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: 'anime_season_2',
    releaseAnimeEpisodeId: 'anime_episode_19',
  }],
  ['location_school_ohananomitsu_university', {
    name: { kanji: 'お花の蜜大学', hiragana: 'おはなのみつだいがく' },
    anotherNames: [
      { kanji: 'お花大', hiragana: 'おはなだい' },
      { kanji: 'お花の蜜学園大学部', hiragana: 'おはなのみつがくえんだいがくぶ' },
    ],
    releaseOriginalMainEpisodeId: 'episode_main_132',
    releaseOriginalMainVolumeId: 'volume_main_16',
    releaseOriginalSpinoffEpisodeId: undefined,
    releaseAnimeSeasonId: undefined,
    releaseAnimeEpisodeId: undefined,
  }],
] as const satisfies DataEntries<LocationIdBase<'school'>, Location>;

export type SchoolLocationId = DataId<typeof schoolsEntries>;

export const SCHOOLS: ReadonlyMap<SchoolLocationId, Location> = defineEntries(schoolsEntries);
