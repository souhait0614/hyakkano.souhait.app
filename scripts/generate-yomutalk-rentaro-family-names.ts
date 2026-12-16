/**
 * よむとーく＋内蔵小説「恋太郎ファミリー 名前一覧」を登場範囲ごとに生成するスクリプト
 * アウトプット先は第1引数で指定できる(既定: .output/yomutalk-rentaro-family-names)
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { GIRLFRIEND_CHARACTERS } from '@data/characters/girlfriends';
import { RENTARO_CHARACTERS } from '@data/characters/rentaro';

import type { Character, PersonName } from '@/types/Data';
import type { ReleasedLevel } from '@/types/ReleasedLevel';
import { RELEASED_LEVELS } from '@/constants/released-level';
import { checkReleasedData } from '@/utils/data';

// --- Constants ---

const DEFAULT_OUTPUT_DIR = '.output/yomutalk-rentaro-family-names';

const FILE_NAME_SUFFIXES = {
  anime: 'anime',
  comics: 'comics',
  jumpPlus: 'jump-plus',
  youngJump: 'young-jump',
} as const satisfies Record<ReleasedLevel, string>;

const FILE_HEADER = [
  '恋太郎ファミリー 名前一覧',
  '愛城恋太郎',
  '',
  '-------------------------------------------------------',
  '【テキスト中に現れる記号について】',
  '',
  '《》：ルビ',
  '（例）好本《よしもと》',
  '',
  '｜：ルビの付く文字列の始まりを特定する記号',
  '（例）｜あー子《あーこ》',
  '-------------------------------------------------------',
  '',
].join('\n');

const NAME_SEPARATOR = '\u3000';
const ANOTHER_NAME_SEPARATOR = '\u3000\u3000';
const KANJI_PATTERN = /\p{Script=Han}/u;

// --- Text formatting ---

function formatSegment(kanji: string, hiragana: string): string {
  return KANJI_PATTERN.test(kanji) ? `｜${kanji}《${hiragana}》` : kanji;
}

function formatPersonName(name: PersonName): string {
  return name.kanji.map((kanji, index) => {
    const hiragana = name.hiragana[index];
    if (hiragana === undefined) throw new Error(`Missing hiragana for ${kanji}`);
    return formatSegment(kanji, hiragana);
  }).join(NAME_SEPARATOR);
}

function formatCharacterLine(character: Character): string {
  const parts = [formatPersonName(character.name)];
  for (const anotherName of character.anotherNames ?? []) {
    parts.push(formatPersonName(anotherName));
  }
  for (const nickname of character.nicknames ?? []) {
    parts.push(formatPersonName(nickname));
  }
  return parts.join(ANOTHER_NAME_SEPARATOR);
}

function getFileName(level: ReleasedLevel): string {
  return `rentaro-family-names-${FILE_NAME_SUFFIXES[level]}.txt`;
}

// --- Main ---

async function main() {
  const outputDir = process.argv[2] ?? DEFAULT_OUTPUT_DIR;
  await mkdir(outputDir, { recursive: true });

  const characters = [...RENTARO_CHARACTERS.values(), ...GIRLFRIEND_CHARACTERS.values()];

  for (const level of RELEASED_LEVELS) {
    const lines = characters
      .filter((character) => checkReleasedData(character, level))
      .map(formatCharacterLine);
    const filePath = join(outputDir, getFileName(level));
    await writeFile(filePath, `${FILE_HEADER}\n${lines.join('\n')}\n`, 'utf8');
    console.log(`${level}: ${lines.length} characters -> ${filePath}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
