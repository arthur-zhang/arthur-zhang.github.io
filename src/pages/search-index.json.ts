import type { APIRoute } from 'astro';
import { formatDate, getExcerpt, getSortedPosts } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();

  const items = [
    ...posts.map((post) => ({
      type: 'post',
      title: post.data.title,
      url: `/posts/${post.id}/`,
      date: formatDate(post.data.date),
      categories: post.data.categories,
      excerpt: getExcerpt(post, 120),
    })),
    {
      type: 'page',
      title: '首页',
      url: '/',
      date: '',
      categories: [],
      excerpt: '返回 Arthur Blog 首页，浏览最新文章。',
    },
    {
      type: 'page',
      title: '分类',
      url: '/categories/',
      date: '',
      categories: [],
      excerpt: '按主题分类浏览全部文章。',
    },
    {
      type: 'page',
      title: '归档',
      url: '/archives/',
      date: '',
      categories: [],
      excerpt: '按年份时间线查看历史文章。',
    },
    {
      type: 'page',
      title: '关于',
      url: '/about/',
      date: '',
      categories: [],
      excerpt: '关于 Arthur Zhang 与联系方式。',
    },
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
