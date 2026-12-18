import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  return rss({
    title: 'polog — AI 산업·개발 데일리 브리핑',
    description: '매일 오전 8시(KST) 업데이트되는 AI 산업·개발 기술 데일리 브리핑 블로그',
    site: new URL(`${base}/`, context.site ?? 'https://po9357.github.io'),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `${base}/posts/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>ko-kr</language>',
  });
}
