import { Article } from "@/types/article";

// Reliable RSS feed sources - only verified, trustworthy news sources
const RSS_FEEDS = {
  global: [
    { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News' },
    { url: 'https://www.theguardian.com/world/rss', source: 'The Guardian' },
    { url: 'https://www.aljazeera.com/xml/rss/all.xml', source: 'Al Jazeera' },
  ],
  local: [
    { url: 'https://www.trthaber.com/sondakika.rss', source: 'TRT Haber' },
    { url: 'https://www.ntv.com.tr/gundem.rss', source: 'NTV' },
    { url: 'https://www.cumhuriyet.com.tr/rss/son_dakika.xml', source: 'Cumhuriyet' },
  ]
};

// Cache for articles with 10 minute expiration for better performance
interface CachedData {
  articles: Article[];
  timestamp: number;
}
const articleCache = new Map<string, CachedData>();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// RSS to JSON proxy service
const RSS_PROXY = 'https://api.rss2json.com/v1/api.json?rss_url=';

// Generate stable ID from article link
const generateArticleId = (link: string, source: string): string => {
  // Use link as unique identifier, or fallback to source + timestamp
  if (link && link !== '#') {
    // Create a simple hash from the link
    const hash = link.split('').reduce((acc, char) => {
      return ((acc << 5) - acc) + char.charCodeAt(0);
    }, 0);
    return `${source.replace(/\s/g, '-')}-${Math.abs(hash)}`;
  }
  return `${source.replace(/\s/g, '-')}-${Date.now()}-${Math.random()}`;
};

// Parse RSS feed and convert to Article format
const parseFeed = async (feedUrl: string, source: string, category: 'global' | 'local'): Promise<Article[]> => {
  try {
    const response = await fetch(`${RSS_PROXY}${encodeURIComponent(feedUrl)}`);
    
    if (!response.ok) {
      console.warn(`Failed to fetch from ${source}: ${response.status}`);
      return [];
    }
    
    const data = await response.json();
    
    if (data.status !== 'ok' || !data.items) {
      console.warn(`Failed to parse feed from ${source}:`, data.message);
      return [];
    }

    return data.items.slice(0, 15).map((item: any) => {
      // Clean HTML tags from description
      const cleanDescription = item.description?.replace(/<[^>]*>/g, '').trim() || '';
      const articleLink = item.link || item.guid || '#';
      
      return {
        id: generateArticleId(articleLink, source),
        title: item.title || 'Başlık Yok',
        summary: cleanDescription.slice(0, 300) || item.title,
        content: item.content?.replace(/<[^>]*>/g, '') || cleanDescription,
        link: articleLink,
        image: item.thumbnail || item.enclosure?.link || null,
        source: source,
        publishedAt: new Date(item.pubDate || Date.now()),
        category: category
      };
    });
  } catch (error) {
    console.error(`Error fetching RSS feed from ${source}:`, error);
    return [];
  }
};

// Fetch all feeds for a category
const fetchCategoryFeeds = async (category: 'global' | 'local'): Promise<Article[]> => {
  // Check cache first
  const cacheKey = category;
  const cached = articleCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`Using cached data for ${category} (${cached.articles.length} articles)`);
    return [...cached.articles]; // Return copy to prevent mutations
  }

  console.log(`Fetching fresh data for ${category}...`);
  const feeds = RSS_FEEDS[category];
  const allArticles: Article[] = [];

  // Fetch all feeds in parallel for better performance
  const feedPromises = feeds.map(feed => parseFeed(feed.url, feed.source, category));
  const results = await Promise.all(feedPromises);
  
  // Combine all articles
  results.forEach(articles => {
    allArticles.push(...articles);
  });

  // Sort by publish date (newest first)
  allArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

  // Cache the results
  if (allArticles.length > 0) {
    articleCache.set(cacheKey, {
      articles: allArticles,
      timestamp: Date.now()
    });
    console.log(`Fetched and cached ${allArticles.length} articles for ${category}`);
  } else {
    console.warn(`No articles fetched for ${category}`);
  }

  return allArticles;
};

// Main function to get articles
export const getArticles = async (
  category: 'all' | 'local' | 'global' = 'all'
): Promise<Article[]> => {
  try {
    let articles: Article[] = [];

    if (category === 'all') {
      // Fetch both categories in parallel
      const [global, local] = await Promise.all([
        fetchCategoryFeeds('global'),
        fetchCategoryFeeds('local')
      ]);
      articles = [...global, ...local];
    } else if (category === 'global') {
      articles = await fetchCategoryFeeds('global');
    } else if (category === 'local') {
      articles = await fetchCategoryFeeds('local');
    }
    
    // Sort by date (newest first)
    articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

    return articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

// Helper function to get relative time display
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Az önce';
  if (diffMins < 60) return `${diffMins} dakika önce`;
  if (diffHours < 24) return `${diffHours} saat önce`;
  if (diffDays < 7) return `${diffDays} gün önce`;
  
  return date.toLocaleDateString('tr-TR', { 
    day: 'numeric', 
    month: 'long',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
  });
};
