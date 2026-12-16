import rss from '@astrojs/rss';
import { getPosts } from '../../posts';
import { SITE } from '../../consts';
export async function GET(context) {
  const posts = (await getPosts('tr')).filter((p) => !p.data.sample);
  return rss({
    title: SITE.name,
    description: 'Kontrol, stabilizasyon ve gören sensörler',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/tr/articles/${p.data.urlSlug}/` })),
    customData: '<language>tr</language>',
  });
}
