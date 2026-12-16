import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';
import { ARTICLES } from '@/data/articles';
import { DEFAULT_VLOGS, BlogPost } from '@/data/posts';
import { EPISODES } from '@/data/episodes';
import { REELS } from '@/data/reels';

function getCustomPostsForSitemap(): BlogPost[] {
  const localDataFilePath = path.join(process.cwd(), 'src', 'data', 'custom_posts.json');
  const tmpDataFilePath = path.join('/tmp', 'custom_posts.json');
  const map = new Map<string, BlogPost>();

  const inMem = (globalThis as any).__harshita_custom_posts as BlogPost[] | undefined;
  if (Array.isArray(inMem)) {
    for (const p of inMem) if (p && p.id) map.set(p.id, p);
  }

  try {
    if (fs.existsSync(localDataFilePath)) {
      const data = fs.readFileSync(localDataFilePath, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        for (const p of parsed) if (p && p.id && !map.has(p.id)) map.set(p.id, p);
      }
    }
  } catch (e) {}

  try {
    if (fs.existsSync(tmpDataFilePath)) {
      const data = fs.readFileSync(tmpDataFilePath, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        for (const p of parsed) if (p && p.id && !map.has(p.id)) map.set(p.id, p);
      }
    }
  } catch (e) {}

  return Array.from(map.values());
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.harshitadagha.in';

  // Core static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/profile`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/publications`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/episodes`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/top-female-podcasters`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },

    {
      url: `${baseUrl}/top-10`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/top-podcasters-in-india`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/best-female-podcasts-india`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/best-indian-podcasts`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/best-podcast-in-india`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/popular-women-podcasts-india`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/be-a-guest`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/highlights`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Dynamic Blog Articles (Editorial set)
  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.id}`,
    lastModified: article.featured ? new Date() : new Date(article.date),
    changeFrequency: 'daily',
    priority: article.featured ? 1.0 : 0.8,
  }));

  // Dynamic Video Vlogs (Default set)
  const vlogRoutes: MetadataRoute.Sitemap = DEFAULT_VLOGS.map((vlog) => ({
    url: `${baseUrl}/blog/${vlog.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Dynamic Custom Admin Posts (Instantly added upon publishing)
  const customPosts = getCustomPostsForSitemap();
  const customPostRoutes: MetadataRoute.Sitemap = customPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: post.createdAt ? new Date(post.createdAt) : new Date(),
    changeFrequency: 'daily',
    priority: 0.95,
  }));

  // Dynamic Episode Pages
  const episodeRoutes: MetadataRoute.Sitemap = EPISODES.map((ep) => ({
    url: `${baseUrl}/episodes/${ep.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Dynamic Reel Highlight Pages
  const highlightRoutes: MetadataRoute.Sitemap = REELS.map((reel) => ({
    url: `${baseUrl}/highlights/${reel.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const allRoutes: MetadataRoute.Sitemap = [
    ...staticRoutes, 
    ...articleRoutes, 
    ...customPostRoutes, 
    ...vlogRoutes, 
    ...episodeRoutes, 
    ...highlightRoutes
  ];

  // Deduplicate by URL ensuring unique canonical entries in sitemap.xml
  const uniqueMap = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const route of allRoutes) {
    if (!uniqueMap.has(route.url)) {
      uniqueMap.set(route.url, route);
    }
  }

  return Array.from(uniqueMap.values());
}
