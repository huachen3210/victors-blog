import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export const prerender = true;

export async function ALL(context) {
  const posts = await getCollection('posts');
  const sortedPosts = posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: "Victor's blog",
    description: "Ideas, notes, and articles by Victor.",
    site: context.site || 'https://victorsblog.com',
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
