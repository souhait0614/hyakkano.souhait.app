import type { DataEntries, DataId } from '@/types/Data';

export function defineEntries<T extends DataEntries<string, unknown>>(entries: T): ReadonlyMap<DataId<T>, T[number][1]> {
  const map = new Map<DataId<T>, T[number][1]>();
  for (const [id, data] of entries) {
    if (map.has(id)) throw new Error(`Duplicate data id: ${id}`);
    map.set(id, data);
  }
  return map;
}
