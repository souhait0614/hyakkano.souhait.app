import { ReleasedLevel } from '@/types/ReleasedLevel';
import { getLatestReleasedData } from '@/utils/data';

import type { ImeDictGenerateOptions } from './schemas';

export function getLatestImeDictReleasedData() {
  return getLatestReleasedData();
}

export const GENERATE_OPTIONS_COMICS_COMMONS = {
  releasedLevel: ReleasedLevel.comics,
  title: true,
  songs: false,
  terms: false,
  characterRentaro: true,
  characterGirlfriends: true,
  characterAuthors: true,
  characterCircletLoveStory: false,
  characterGoriraAlliance: false,
  characterJurassicHighSchoolBaseballTeam: false,
  characterPeppePentaro: false,
  characterOthers: false,
  seiyuusAnime: false,
  seiyuusVoiceDrama: false,
  schools: true,
  towns: true,
} as const satisfies Required<ImeDictGenerateOptions>;

export const GENERATE_OPTIONS_JUMP_PLUS_COMMONS = {
  releasedLevel: ReleasedLevel.jumpPlus,
  title: true,
  songs: true,
  terms: true,
  characterRentaro: true,
  characterGirlfriends: true,
  characterAuthors: true,
  characterCircletLoveStory: true,
  characterGoriraAlliance: true,
  characterJurassicHighSchoolBaseballTeam: true,
  characterPeppePentaro: true,
  characterOthers: true,
  seiyuusAnime: false,
  seiyuusVoiceDrama: false,
  schools: true,
  towns: true,
} as const satisfies Required<ImeDictGenerateOptions>;

export const GENERATE_OPTIONS_YOUNG_JUMP_ALL = {
  releasedLevel: ReleasedLevel.youngJump,
  title: true,
  songs: true,
  terms: true,
  characterRentaro: true,
  characterGirlfriends: true,
  characterAuthors: true,
  characterCircletLoveStory: true,
  characterGoriraAlliance: true,
  characterJurassicHighSchoolBaseballTeam: true,
  characterPeppePentaro: true,
  characterOthers: true,
  seiyuusAnime: true,
  seiyuusVoiceDrama: true,
  schools: true,
  towns: true,
} as const satisfies Required<ImeDictGenerateOptions>;
