import fs from 'fs';
import path from 'path';
import type { Update } from '@/types/updates';

export function getAllUpdates(locale: string, project: string): Update[] {
  const filePath = path.join(
    process.cwd(),
    'src',
    'data',
    locale,
    `updates-${project}.json`,
  );

  if (!fs.existsSync(filePath)) {
    return [];
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as Update[];
}
