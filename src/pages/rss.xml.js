import rss from '@astrojs/rss';
import { getPosts } from '../posts';
import { SITE } from '../consts';
export async function GET(context) {
  const posts = (await getPosts('en')).filter((p) => !p.data.sample);
  return rss({
    title: SITE.name,
    description: 'Control, stabilization and the sensors that see',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/articles/${p.data.urlSlug}/` })),
    customData: '<language>en</language>',
  });
}
