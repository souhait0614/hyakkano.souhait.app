import type { AnimeEpisodeId } from '@data/anime/episodes';
import type { AnimeSeasonId } from '@data/anime/seasons';
import type { MainRegularEpisodeId } from '@data/episodes/main';
import type { MainExtraEpisodeId } from '@data/episodes/main-extras';
import type { SpinoffRegularEpisodeId } from '@data/episodes/spinoff';
import type { SpinoffExtraEpisodeId } from '@data/episodes/spinoff-extras';
import type { SeiyuuAnimeId } from '@data/seiyuus/anime';
import type { SeiyuuVoiceDramaId } from '@data/seiyuus/voice-drama';
import type { MainVolumeId } from '@data/volumes/main';
import type { MainWorkId } from '@data/works/main';
import type { SpinoffWorkId } from '@data/works/spinoff';

export type CharacterIdBase<T extends string> = `character_${T}_${string}`;
export type CharacterId = CharacterIdBase<string>;
export type SeiyuuIdBase<T extends string> = `seiyuu_${T}_${string}`;
export type LocationIdBase<T extends string> = `location_${T}_${string}`;
export type TermIdBase<T extends string> = `term_${T}_${string}`;
export type TermId = TermIdBase<string>;
export type WorkIdBase<T extends string> = `work_${T}_${string}`;
export type WorkId = MainWorkId | SpinoffWorkId;
export type WorkReferenceId = WorkIdBase<'main'> | WorkIdBase<'spinoff'>;
export type SongIdBase<T extends string> = `song_${T}_${string}`;
export type EpisodeIdBase<T extends string> = `episode_${T}_${string}`;
export type VolumeIdBase<T extends string> = `volume_${T}_${string}`;
export type AnimeSeasonIdBase = `anime_season_${string}`;
export type AnimeEpisodeIdBase = `anime_episode_${string}`;

export type MainEpisodeId = MainRegularEpisodeId | MainExtraEpisodeId;
export type SpinoffEpisodeId = SpinoffRegularEpisodeId | SpinoffExtraEpisodeId;
export type MangaEpisodeId = MainEpisodeId | SpinoffEpisodeId;

export type DateOnly = [year: number, month: number, day: number];

export interface CommonName {
  kanji: string;
  hiragana: string;
}

export interface PersonName {
  kanji: string[];
  hiragana: string[];
}

export interface PersonNameWithShortNameIndex extends PersonName {
  shortNameIndex: number | undefined;
}

export type CharacterBirthday = [
  month: number,
  day: number,
  hour?: number,
  minute?: number,
  second?: number,
];

export interface Episode {
  workId: WorkId;
  label: string;
  title: string | undefined;
  publishedAt: DateOnly | undefined;
}

export interface Volume {
  workId: WorkId;
  label: string;
  title: string | undefined;
  publishedAt: DateOnly | undefined;
  isbn: string | undefined;
  episodeIds: Array<MangaEpisodeId> | undefined;
}

export interface AnimeSeason {
  workId: WorkId;
  label: string;
  startDate: DateOnly | undefined;
  endDate: DateOnly | undefined;
}

export interface AnimeEpisode {
  seasonId: AnimeSeasonId;
  label: string;
  title: string | undefined;
  airedAt: DateOnly | undefined;
}

export interface ReleasedInfo {
  releaseOriginalMainEpisodeId: MainEpisodeId | undefined;
  releaseOriginalMainVolumeId: MainVolumeId | undefined;
  releaseOriginalSpinoffEpisodeId: SpinoffEpisodeId | undefined;
  releaseAnimeSeasonId: AnimeSeasonId | undefined;
  releaseAnimeEpisodeId: AnimeEpisodeId | undefined;
}

export interface VariantCharacter extends ReleasedInfo {
  variantName: PersonName;
  anotherNames: Array<PersonNameWithShortNameIndex> | undefined;
  nicknames: Array<PersonName> | undefined;
  age: number | undefined;
  seiyuuAnimeIds: Array<SeiyuuAnimeId> | undefined;
}

export interface Character extends ReleasedInfo {
  name: PersonNameWithShortNameIndex;
  anotherNames: Array<PersonNameWithShortNameIndex> | undefined;
  nicknames: Array<PersonName> | undefined;
  birthday: CharacterBirthday | undefined;
  age: number | undefined;
  seiyuuAnimeIds: Array<SeiyuuAnimeId> | undefined;
  seiyuuVoiceDramaIds?: Array<SeiyuuVoiceDramaId>;
  variants?: Array<[id: string, VariantCharacter]> | undefined;
}

export interface GirlfriendCharacter extends Character {
  girlfriendNumber: number;
}

export interface Location extends ReleasedInfo {
  name: CommonName;
  anotherNames: CommonName[] | undefined;
}

export interface Term extends ReleasedInfo {
  name: CommonName;
  description: string;
}

export interface Seiyuu {
  name: PersonName;
}

export interface Work {
  name: CommonName;
  shortNames: CommonName[] | undefined;
  basedOnWorkId: WorkReferenceId | undefined;
}

export const SongType = {
  animeOpening: 'animeOpening',
  animeEnding: 'animeEnding',
  animeInsertSong: 'animeInsertSong',
  imageSong: 'imageSong',
} as const;

export type SongType = keyof typeof SongType;

export interface SongCredits {
  lyrics?: string;
  lyricsCooperation?: string;
  composition?: string;
  arrangement?: string;
}

export interface Song {
  name: CommonName;
  type: SongType;
  releaseAnimeSeasonId: AnimeSeasonId | undefined;
  releaseAnimeEpisodeId: AnimeEpisodeId | undefined;
  albumName: CommonName | undefined;
  artistName: string | undefined;
  artistCharacterIds: Array<CharacterId> | undefined;
  credits: SongCredits | undefined;
}

export type DataEntries<T extends string, U> = ReadonlyArray<[id: T, data: U]>;
export type DataId<T extends DataEntries<string, unknown>> = T[number][0];
