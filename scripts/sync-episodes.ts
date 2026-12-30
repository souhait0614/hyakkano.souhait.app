/**
 * ヤンジャン＋・少年ジャンプ＋の更新を確認し、
 * data/episodes/main.ts / data/episodes/spinoff.ts を更新する。
 *
 * 新規話の追加と、publishedAt が未設定の話の公開日を補完することのみ行う。
 * 既存の話のタイトル・話数表記は上書きしない。
 */

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { TITLE_SPINOFF } from '@data/meta';
import ts from 'typescript';

type DateOnly = [year: number, month: number, day: number];

interface EpisodeEntry {
  number: number;
  label: string;
  title: string | undefined;
  publishedAt: DateOnly | undefined;
}

interface SourceEpisode {
  number: number;
  label: string;
  title: string;
}

interface JumpPlusEpisode {
  number: number;
  episodeId: string;
}

interface ExistingEntries {
  entries: Map<number, EpisodeEntry>;
  text: string;
}

interface MergeResult {
  entries: EpisodeEntry[];
  added: number[];
  updatedPublishedAt: number[];
}

const REPO_ROOT = process.cwd();
const MAIN_PATH = join(REPO_ROOT, 'data/episodes/main.ts');
const SPINOFF_PATH = join(REPO_ROOT, 'data/episodes/spinoff.ts');

const YN_EPISODE_URL = 'https://webapi.ynjn.jp/title/1060/episode?isGetAll=true';
const JUMP_ATOM_URL = 'https://shonenjumpplus.com/atom/series/13933686331623812153';

const MAIN_WORK_ID = 'work_main_hyakkano';
const SPINOFF_WORK_ID = 'work_spinoff_rentaro_family_no_family_no_nichijou';

const DRY_RUN = process.argv.includes('--dry-run');

// --- HTTP ---

async function fetchText(url: string, headers: Record<string, string> = {}): Promise<string> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          'user-agent': 'Mozilla/5.0',
          ...headers,
        },
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}: ${url}`);
      }
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 2_000 * attempt));
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`Failed to fetch ${url}`);
}

// --- Source parsing ---

function addSourceEpisode(map: Map<number, SourceEpisode>, match: RegExpMatchArray, name: string): void {
  const number = Number(match[1]);
  const title = match[2]?.trim();
  if (!Number.isInteger(number) || number <= 0 || !title) {
    throw new Error(`Invalid Yanjan episode: ${name}`);
  }
  if (map.has(number)) {
    throw new Error(`Duplicate Yanjan episode number: ${number}`);
  }
  map.set(number, { number, label: `第${number}話`, title });
}

function parseYnjnEpisodes(json: unknown): { main: Map<number, SourceEpisode>; spinoff: Map<number, SourceEpisode>; } {
  const episodes = (json as { data?: { episodes?: unknown; }; } | undefined)?.data?.episodes;
  if (!Array.isArray(episodes)) {
    throw new Error('Yanjan response does not contain data.episodes');
  }

  const main = new Map<number, SourceEpisode>();
  const spinoff = new Map<number, SourceEpisode>();
  const spinoffPrefix = `${TITLE_SPINOFF} `;

  for (const episode of episodes) {
    const name = (episode as { name?: unknown; } | undefined)?.name;
    if (typeof name !== 'string') continue;

    const mainMatch = name.match(/^第(\d+)話 (.+)$/);
    if (mainMatch) {
      addSourceEpisode(main, mainMatch, name);
      continue;
    }

    if (!name.startsWith(spinoffPrefix)) continue;
    const spinoffMatch = name.slice(spinoffPrefix.length).match(/^第(\d+)話 (.+)$/);
    if (spinoffMatch) addSourceEpisode(spinoff, spinoffMatch, name);
  }

  return { main, spinoff };
}

function addJumpPlusEpisode(map: Map<number, JumpPlusEpisode>, number: number, episodeId: string): void {
  if (!Number.isInteger(number) || number <= 0) {
    throw new Error(`Invalid Jump+ episode number: ${number}`);
  }
  if (map.has(number)) {
    throw new Error(`Duplicate Jump+ episode number: ${number}`);
  }
  map.set(number, { number, episodeId });
}

function parseJumpPlusFeed(xml: string): { main: Map<number, JumpPlusEpisode>; spinoff: Map<number, JumpPlusEpisode>; } {
  const main = new Map<number, JumpPlusEpisode>();
  const spinoff = new Map<number, JumpPlusEpisode>();
  const spinoffPrefix = `[${TITLE_SPINOFF}/`;

  for (const match of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const entry = match[1];
    if (entry === undefined) continue;
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
    const link = entry.match(/<link href="([^"]+)"/)?.[1];
    if (!title || !link) continue;
    const episodeId = link.match(/\/episode\/(\d+)/)?.[1];
    if (!episodeId) continue;

    const mainMatch = title.match(/^\[第(\d+)話\]/);
    if (mainMatch) {
      addJumpPlusEpisode(main, Number(mainMatch[1]), episodeId);
      continue;
    }

    if (!title.startsWith(spinoffPrefix)) continue;
    const spinoffMatch = title.slice(spinoffPrefix.length).match(/^(\d+)話\]/);
    if (spinoffMatch) addJumpPlusEpisode(spinoff, Number(spinoffMatch[1]), episodeId);
  }

  return { main, spinoff };
}

async function fetchJumpPlusPublishedAt(episodeId: string): Promise<DateOnly> {
  const html = await fetchText(`https://shonenjumpplus.com/episode/${episodeId}`);
  const iso = html.match(/&quot;publishedAt&quot;:&quot;([^&]+)&quot;/)?.[1];
  if (!iso) {
    throw new Error(`publishedAt not found in Jump+ episode: ${episodeId}`);
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid Jump+ publishedAt: ${iso}`);
  }
  const jst = new Date(date.getTime() + (9 * 60 * 60 * 1_000));
  return [jst.getUTCFullYear(), jst.getUTCMonth() + 1, jst.getUTCDate()];
}

// --- Existing TS parsing ---

function findArrayLiteral(node: ts.Node, variableName: string): ts.ArrayLiteralExpression | undefined {
  if (
    ts.isVariableDeclaration(node)
    && ts.isIdentifier(node.name)
    && node.name.text === variableName
  ) {
    let initializer = node.initializer;
    while (initializer && (ts.isAsExpression(initializer) || ts.isSatisfiesExpression(initializer))) {
      initializer = initializer.expression;
    }
    if (initializer && ts.isArrayLiteralExpression(initializer)) return initializer;
  }
  return ts.forEachChild(node, (child) => findArrayLiteral(child, variableName));
}

function getObjectProperties(node: ts.ObjectLiteralExpression): Map<string, ts.Expression> {
  const properties = new Map<string, ts.Expression>();
  for (const property of node.properties) {
    if (!ts.isPropertyAssignment(property)) continue;
    const name = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : undefined;
    if (name !== undefined) properties.set(name, property.initializer);
  }
  return properties;
}

function readStringProperty(properties: Map<string, ts.Expression>, name: string, id: string): string {
  const expression = properties.get(name);
  if (!expression || !ts.isStringLiteral(expression)) {
    throw new Error(`${id}: ${name} must be a string literal`);
  }
  return expression.text;
}

function readOptionalStringProperty(properties: Map<string, ts.Expression>, name: string, id: string): string | undefined {
  const expression = properties.get(name);
  if (!expression) throw new Error(`${id}: ${name} is missing`);
  if (ts.isStringLiteral(expression)) return expression.text;
  if (ts.isIdentifier(expression) && expression.text === 'undefined') return undefined;
  throw new Error(`${id}: ${name} must be a string literal or undefined`);
}

function readOptionalDateProperty(properties: Map<string, ts.Expression>, name: string, id: string): DateOnly | undefined {
  const expression = properties.get(name);
  if (!expression) throw new Error(`${id}: ${name} is missing`);
  if (ts.isIdentifier(expression) && expression.text === 'undefined') return undefined;
  if (!ts.isArrayLiteralExpression(expression) || expression.elements.length !== 3) {
    throw new Error(`${id}: ${name} must be a [year, month, day] tuple or undefined`);
  }
  const values = expression.elements.map((element) => {
    if (!ts.isNumericLiteral(element)) throw new Error(`${id}: ${name} must contain numeric literals`);
    return Number(element.text);
  });
  const [year, month, day] = values;
  if (year === undefined || month === undefined || day === undefined) {
    throw new Error(`${id}: ${name} must be a [year, month, day] tuple`);
  }
  return [year, month, day];
}

async function readExistingEntries(filePath: string, variableName: string): Promise<ExistingEntries> {
  const text = await readFile(filePath, 'utf8');
  const sourceFile = ts.createSourceFile(filePath, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const arrayLiteral = findArrayLiteral(sourceFile, variableName);
  if (!arrayLiteral) {
    throw new Error(`Array literal not found: ${filePath} (${variableName})`);
  }

  const entries = new Map<number, EpisodeEntry>();
  for (const element of arrayLiteral.elements) {
    if (!ts.isArrayLiteralExpression(element) || element.elements.length !== 2) {
      throw new Error(`Unexpected entry shape in ${filePath}`);
    }
    const [idNode, dataNode] = element.elements;
    if (!idNode || !dataNode || !ts.isStringLiteral(idNode) || !ts.isObjectLiteralExpression(dataNode)) {
      throw new Error(`Unexpected entry shape in ${filePath}`);
    }
    const id = idNode.text;
    const match = id.match(/^episode_(?:main|spinoff)_(\d+)$/);
    if (!match) throw new Error(`Unexpected episode id: ${id}`);
    const number = Number(match[1]);
    if (entries.has(number)) throw new Error(`Duplicate episode number in ${filePath}: ${number}`);

    const properties = getObjectProperties(dataNode);
    entries.set(number, {
      number,
      label: readStringProperty(properties, 'label', id),
      title: readOptionalStringProperty(properties, 'title', id),
      publishedAt: readOptionalDateProperty(properties, 'publishedAt', id),
    });
  }

  return { entries, text };
}

// --- Merge and generate ---

async function mergeEntries(params: {
  existing: Map<number, EpisodeEntry>;
  source: Map<number, SourceEpisode>;
  jump: Map<number, JumpPlusEpisode>;
  labelName: string;
}): Promise<MergeResult> {
  const { existing, source, jump, labelName } = params;

  for (const number of existing.keys()) {
    if (!source.has(number)) {
      throw new Error(`${labelName}: Yanjan response is missing existing episode ${number}`);
    }
  }
  for (const number of jump.keys()) {
    if (!source.has(number) && !existing.has(number)) {
      throw new Error(`${labelName}: Jump+ has episode ${number} but Yanjan list does not`);
    }
  }

  const numbers = [...new Set([...existing.keys(), ...source.keys()])].sort((a, b) => a - b);
  const entries: EpisodeEntry[] = [];
  const added: number[] = [];
  const updatedPublishedAt: number[] = [];

  for (const number of numbers) {
    const existingEntry = existing.get(number);
    const sourceEntry = source.get(number);
    const jumpEntry = jump.get(number);

    if (existingEntry) {
      const entry: EpisodeEntry = { ...existingEntry };
      if (entry.title === undefined && sourceEntry !== undefined) {
        entry.title = sourceEntry.title;
      }
      if (entry.publishedAt === undefined && jumpEntry !== undefined) {
        entry.publishedAt = await fetchJumpPlusPublishedAt(jumpEntry.episodeId);
        updatedPublishedAt.push(number);
      }
      entries.push(entry);
      continue;
    }

    if (!sourceEntry) throw new Error(`${labelName}: episode ${number} has no source data`);
    const publishedAt = jumpEntry === undefined ? undefined : await fetchJumpPlusPublishedAt(jumpEntry.episodeId);
    entries.push({
      number,
      label: sourceEntry.label,
      title: sourceEntry.title,
      publishedAt,
    });
    added.push(number);
  }

  return { entries, added, updatedPublishedAt };
}

function quote(value: string): string {
  return `'${value
    .replace(/\\/g, '\\\\')
    .replace(/'/g, '\\\'')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')}'`;
}

function generateFile(params: {
  variableName: string;
  typeName: string;
  mapName: string;
  workId: string;
  fileKey: 'main' | 'spinoff';
  entries: EpisodeEntry[];
}): string {
  const lines = [
    'import type { DataEntries, DataId, Episode, EpisodeIdBase } from \'@/types/Data\';',
    'import { defineEntries } from \'@/utils/dataEntries\';',
    '',
    `const ${params.variableName} = [`,
  ];

  for (const entry of params.entries) {
    lines.push(`  ['episode_${params.fileKey}_${entry.number}', {`);
    lines.push(`    workId: '${params.workId}',`);
    lines.push(`    label: ${quote(entry.label)},`);
    lines.push(`    title: ${entry.title === undefined ? 'undefined' : quote(entry.title)},`);
    if (entry.publishedAt === undefined) {
      lines.push('    // 少年ジャンプ＋未公開のため undefined');
      lines.push('    publishedAt: undefined,');
    } else {
      lines.push(`    publishedAt: [${entry.publishedAt.join(', ')}],`);
    }
    lines.push('  }],');
  }

  lines.push(`] as const satisfies DataEntries<EpisodeIdBase<'${params.fileKey}'>, Episode>;`);
  lines.push('');
  lines.push(`export type ${params.typeName} = DataId<typeof ${params.variableName}>;`);
  lines.push('');
  lines.push(`export const ${params.mapName}: ReadonlyMap<${params.typeName}, Episode> = defineEntries(${params.variableName});`);
  lines.push('');
  return lines.join('\n');
}

// --- Main ---

async function main(): Promise<void> {
  const [ynText, jumpXml] = await Promise.all([
    fetchText(YN_EPISODE_URL, { Referer: 'https://ynjn.jp/title/1060/' }),
    fetchText(JUMP_ATOM_URL),
  ]);
  const yn = parseYnjnEpisodes(JSON.parse(ynText));
  const jump = parseJumpPlusFeed(jumpXml);

  const [existingMain, existingSpinoff] = await Promise.all([
    readExistingEntries(MAIN_PATH, 'mainEpisodesEntries'),
    readExistingEntries(SPINOFF_PATH, 'spinoffEpisodesEntries'),
  ]);

  const mainResult = await mergeEntries({
    existing: existingMain.entries,
    source: yn.main,
    jump: jump.main,
    labelName: 'main',
  });
  const spinoffResult = await mergeEntries({
    existing: existingSpinoff.entries,
    source: yn.spinoff,
    jump: jump.spinoff,
    labelName: 'spinoff',
  });

  const mainText = generateFile({
    variableName: 'mainEpisodesEntries',
    typeName: 'MainRegularEpisodeId',
    mapName: 'MAIN_EPISODES',
    workId: MAIN_WORK_ID,
    fileKey: 'main',
    entries: mainResult.entries,
  });
  const spinoffText = generateFile({
    variableName: 'spinoffEpisodesEntries',
    typeName: 'SpinoffRegularEpisodeId',
    mapName: 'SPINOFF_EPISODES',
    workId: SPINOFF_WORK_ID,
    fileKey: 'spinoff',
    entries: spinoffResult.entries,
  });

  const changedMain = mainText !== existingMain.text;
  const changedSpinoff = spinoffText !== existingSpinoff.text;
  if (!changedMain && !changedSpinoff) {
    console.log('変更なし');
    return;
  }

  const summaries: string[] = [];
  if (mainResult.added.length > 0) {
    summaries.push(`main: 追加 ${mainResult.added.map((n) => `第${n}話`).join(', ')}`);
  }
  if (mainResult.updatedPublishedAt.length > 0) {
    summaries.push(`main: 公開日を補完 ${mainResult.updatedPublishedAt.map((n) => `第${n}話`).join(', ')}`);
  }
  if (spinoffResult.added.length > 0) {
    summaries.push(`spinoff: 追加 ${spinoffResult.added.map((n) => `第${n}話`).join(', ')}`);
  }
  if (spinoffResult.updatedPublishedAt.length > 0) {
    summaries.push(`spinoff: 公開日を補完 ${spinoffResult.updatedPublishedAt.map((n) => `第${n}話`).join(', ')}`);
  }
  if (summaries.length === 0) {
    summaries.push('ファイル形式を正規化');
  }
  console.log(summaries.join('\n'));

  if (DRY_RUN) {
    console.log('--dry-run のためファイルは書き込みません');
    return;
  }

  if (changedMain) await writeFile(MAIN_PATH, mainText, 'utf8');
  if (changedSpinoff) await writeFile(SPINOFF_PATH, spinoffText, 'utf8');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
