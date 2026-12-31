import { getCollection, type CollectionEntry } from 'astro:content';
import { requiredWhenPublished, studySections } from './vocab';

export type Study = CollectionEntry<'studies'>;
export type Note = CollectionEntry<'notes'>;

/** All studies in number order. The file name is the study number. */
export async function getStudies(): Promise<Study[]> {
  const studies = await getCollection('studies');
  for (const { id } of studies) {
    if (!/^\d{3}$/.test(id)) {
      throw new Error(`Study file "${id}.md" must be named with three digits, for example 003.md`);
    }
  }
  return studies.sort((a, b) => a.id.localeCompare(b.id));
}

/** Published notes, newest first. Drafts are left out of every build. */
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('notes', ({ data }) => !data.draft);
  const known = new Set((await getStudies()).map(({ id }) => id));
  for (const { id, data } of notes) {
    if (data.study && !known.has(data.study)) {
      throw new Error(`Note "${id}" refers to study ${data.study}, which does not exist`);
    }
  }
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/**
 * Splits a study's rendered Markdown at its level-two headings.
 * Empty sections are dropped; unknown headings stop the build.
 */
export function readSections(study: Study) {
  const fail = (message: string): never => {
    throw new Error(`Study ${study.id}: ${message}`);
  };
  const html = (study.rendered?.html ?? '').replace(/<!--[\s\S]*?-->/g, '');
  if (html.includes('__ASTRO_IMAGE_')) {
    fail('put figures in public/figures/ and link to them as /figures/name.svg');
  }

  const [main = '', ...notes] = html.split(/(?=<section[^>]*data-footnotes)/);
  const [before = '', ...parts] = main.split(/<h2[^>]*>([\s\S]*?)<\/h2>/);
  if (before.trim()) fail('text must sit under a "## " heading');

  const found = new Map<string, string>();
  for (let i = 0; i < parts.length; i += 2) {
    const heading = parts[i]!.replace(/<[^>]+>/g, '').trim();
    if (!(studySections as readonly string[]).includes(heading)) {
      fail(`unknown heading "${heading}". Use: ${studySections.join(', ')}`);
    }
    if (found.has(heading)) fail(`heading "${heading}" is used twice`);
    found.set(heading, parts[i + 1]!.trim());
  }

  if (study.data.status === 'Published') {
    for (const heading of requiredWhenPublished) {
      if (!found.get(heading)) fail(`"${heading}" needs content before the study is Published`);
    }
  }

  return {
    sections: studySections
      .map((heading) => ({ heading, html: found.get(heading) ?? '' }))
      .filter((section) => section.html),
    footnotes: notes.join(''),
  };
}
