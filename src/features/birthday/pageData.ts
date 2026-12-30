import { AUTHOR_CHARACTERS } from '@data/characters/authors';
import { GIRLFRIEND_CHARACTERS } from '@data/characters/girlfriends';
import { RENTARO_CHARACTERS } from '@data/characters/rentaro';

import type { Character, GirlfriendCharacter } from '@/types/Data';
import { ReleasedLevel } from '@/types/ReleasedLevel';
import { isReleasedOnJumpPlus } from '@/utils/data';

import type { BirthdayCharacter, BirthdayCharacterType } from './types';

function getReleasedLevel(character: Character) {
  if (character.releaseAnimeSeasonId !== undefined) {
    return ReleasedLevel.anime;
  }
  if (character.releaseOriginalMainVolumeId !== undefined) {
    return ReleasedLevel.comics;
  }
  const episodeId = character.releaseOriginalMainEpisodeId ?? character.releaseOriginalSpinoffEpisodeId;
  if (episodeId !== undefined) {
    return isReleasedOnJumpPlus(episodeId) ? ReleasedLevel.jumpPlus : ReleasedLevel.youngJump;
  }
  throw new Error(`Invalid character released level: ${character.name.kanji.join('')}`);
}

function makeCharacter(type: BirthdayCharacterType, character: Character | GirlfriendCharacter): BirthdayCharacter {
  if (type === 'GIRLFRIEND') {
    if (!('girlfriendNumber' in character)) throw new Error('Invalid girlfriend character');
    return {
      type,
      name: character.name,
      birthday: character.birthday,
      girlfriendNumber: character.girlfriendNumber,
      releasedLevel: getReleasedLevel(character),
    };
  }
  return {
    type,
    name: character.name,
    birthday: character.birthday,
    releasedLevel: getReleasedLevel(character),
  };
}

export function getBirthdayCharacters(): BirthdayCharacter[] {
  return [
    ...Array.from(RENTARO_CHARACTERS.values()).map((character) => makeCharacter('RENTARO', character)),
    ...Array.from(GIRLFRIEND_CHARACTERS.values()).map((character) => makeCharacter('GIRLFRIEND', character)),
    ...Array.from(AUTHOR_CHARACTERS.values()).map((character) => makeCharacter('AUTHOR', character)),
  ];
}
