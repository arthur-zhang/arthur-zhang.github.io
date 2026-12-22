import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getExcerpt, getSortedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();
  return rss({
    title: 'Arthur Blog',
    description: '记录数据库、网络、JVM 与线上系统排障的思考与实践。',
    site: context.site ?? 'https://agent-internal.ohmyzz.top',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: getExcerpt(post, 200),
      link: `/posts/${post.id}/`,
    })),
    customData: '<language>zh-CN</language>',
  });
}
