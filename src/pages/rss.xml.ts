import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getNotes } from '../lib/content';

export async function GET(context: APIContext) {
  const notes = await getNotes();
  return rss({
    title: 'Five Birds notes',
    description: 'Short research notes from Five Birds, an independent research lab.',
    site: context.site!,
    customData: '<language>en</language>',
    items: notes.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/notes/${id}/`,
    })),
  });
}
