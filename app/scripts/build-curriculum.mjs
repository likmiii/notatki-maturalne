import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..', '..');
const sourceMd = path.join(rootDir, 'biologia', 'podstawa-programowa-2027.md');
const outJson = path.resolve(__dirname, '..', 'src', 'content', 'curriculum-2027.json');

const PARETO_PRIORITY = {
  I: 'medium',
  II: 'high',
  III: 'high',
  IV: 'high',
  V: 'compact',
  VI: 'compact',
  VII: 'compact',
  VIII: 'compact',
  IX: 'medium',
  X: 'compact',
  XI: 'high',
  XII: 'compact',
  XIII: 'high',
  XIV: 'high',
  XV: 'high',
  XVI: 'medium',
  XVII: 'medium',
  XVIII: 'medium',
};

export function parseCurriculumMarkdown(md) {
  const chapters = [];
  let currentChapter = null;
  let currentSection = null;
  let currentSubgroup = null;

  const lines = md.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('# ') || line.startsWith('>') || line === '---') {
      continue;
    }

    const chapterMatch = line.match(/^## ([IVX]+)\.\s+(.+)$/);
    if (chapterMatch) {
      const roman = chapterMatch[1];
      const title = chapterMatch[2].replace(/\.\s*Uczeń:?$/, '').replace(/\.$/, '').trim();
      currentChapter = {
        id: roman,
        roman,
        title,
        priority: PARETO_PRIORITY[roman] ?? 'medium',
        hasDemoContent: roman === 'I',
        items: [],
      };
      chapters.push(currentChapter);
      currentSection = null;
      currentSubgroup = null;
      continue;
    }

    if (!currentChapter) continue;

    const sectionMatch = line.match(/^### (\d+)\.\s+(.+)$/);
    if (sectionMatch) {
      currentSection = {
        num: sectionMatch[1],
        title: sectionMatch[2].replace(/\.\s*Uczeń:?$/, '').replace(/\.$/, '').trim(),
      };
      currentSubgroup = null;
      continue;
    }

    const subgroupMatch = line.match(/^#### (\d+)\)\s+(.+)$/);
    if (subgroupMatch) {
      currentSubgroup = {
        num: subgroupMatch[1],
        title: subgroupMatch[2].replace(/\.\s*Uczeń:?$/, '').replace(/\.$/, '').trim(),
      };
      continue;
    }

    const letterMatch = line.match(/^-\s+([a-z])\)\s+(.+)$/);
    if (letterMatch && currentSection && currentSubgroup) {
      const id = `${currentChapter.id}.${currentSection.num}.${currentSubgroup.num}.${letterMatch[1]}`;
      currentChapter.items.push({
        id,
        section: `${currentSection.title} — ${currentSubgroup.title}`,
        text: letterMatch[2].replace(/[;,]$/, '').trim(),
      });
      continue;
    }

    const numMatch = line.match(/^(\d+)\.\s+(.+)$/);
    if (numMatch) {
      const id = currentSection
        ? `${currentChapter.id}.${currentSection.num}.${numMatch[1]}`
        : `${currentChapter.id}.${numMatch[1]}`;
      currentChapter.items.push({
        id,
        section: currentSection ? currentSection.title : currentChapter.title,
        text: numMatch[2].replace(/[;,]$/, '').trim(),
      });
    }
  }

  return chapters;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const md = fs.readFileSync(sourceMd, 'utf8');
  const chapters = parseCurriculumMarkdown(md);
  if (chapters.length !== 18) {
    throw new Error(`Expected 18 curriculum chapters, got ${chapters.length}`);
  }
  const totalItems = chapters.reduce((acc, ch) => acc + ch.items.length, 0);
  fs.mkdirSync(path.dirname(outJson), { recursive: true });
  fs.writeFileSync(
    outJson,
    JSON.stringify({ version: '2027-DzU-2024-1019', totalItems, chapters }, null, 2),
    'utf8'
  );
  console.log(`Built curriculum-2027.json: ${chapters.length} chapters, ${totalItems} requirements`);
}
