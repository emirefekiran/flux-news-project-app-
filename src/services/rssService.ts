import { Article } from "@/types/article";

// Multi-language RSS feed sources - only verified, trustworthy news sources
const RSS_FEEDS: Record<string, { global: { url: string; source: string }[]; local: { url: string; source: string }[] }> = {
  en: {
    global: [
      { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News' },
      { url: 'https://www.theguardian.com/world/rss', source: 'The Guardian' },
      { url: 'https://rss.cnn.com/rss/edition_world.rss', source: 'CNN' },
    ],
    local: [
      { url: 'https://feeds.bbci.co.uk/news/uk/rss.xml', source: 'BBC UK' },
      { url: 'https://www.theguardian.com/uk-news/rss', source: 'The Guardian UK' },
    ]
  },
  tr: {
    global: [
      { url: 'https://www.aljazeera.com/xml/rss/all.xml', source: 'Al Jazeera' },
      { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News' },
    ],
    local: [
      { url: 'https://www.trthaber.com/sondakika.rss', source: 'TRT Haber' },
      { url: 'https://www.ntv.com.tr/gundem.rss', source: 'NTV' },
      { url: 'https://www.cumhuriyet.com.tr/rss/son_dakika.xml', source: 'Cumhuriyet' },
    ]
  },
  es: {
    global: [
      { url: 'https://feeds.bbci.co.uk/mundo/rss.xml', source: 'BBC Mundo' },
      { url: 'https://www.aljazeera.com/xml/rss/all.xml', source: 'Al Jazeera' },
    ],
    local: [
      { url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada', source: 'El País' },
      { url: 'https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml', source: 'El Mundo' },
    ]
  },
  fr: {
    global: [
      { url: 'https://www.france24.com/fr/rss', source: 'France 24' },
      { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News' },
    ],
    local: [
      { url: 'https://www.lemonde.fr/rss/une.xml', source: 'Le Monde' },
      { url: 'https://www.france24.com/fr/france/rss', source: 'France 24 France' },
    ]
  },
  ar: {
    global: [
      { url: 'https://www.aljazeera.net/xml/rss/all.xml', source: 'الجزيرة' },
      { url: 'https://arabic.cnn.com/api/v1/rss/rss.xml', source: 'CNN بالعربية' },
    ],
    local: [
      { url: 'https://www.aljazeera.net/xml/rss/all.xml', source: 'الجزيرة' },
    ]
  },
  zh: {
    global: [
      { url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml', source: 'BBC中文' },
    ],
    local: [
      { url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml', source: 'BBC中文' },
    ]
  },
  ru: {
    global: [
      { url: 'https://www.bbc.com/russian/news/rss.xml', source: 'BBC Русская служба' },
    ],
    local: [
      { url: 'https://www.bbc.com/russian/news/rss.xml', source: 'BBC Русская служба' },
    ]
  },
  hi: {
    global: [
      { url: 'https://www.bbc.com/hindi/rss.xml', source: 'BBC हिंदी' },
    ],
    local: [
      { url: 'https://www.bbc.com/hindi/india/rss.xml', source: 'BBC हिंदी भारत' },
    ]
  }
};

// Get language code, fallback to English
const getLanguageFeeds = (lang: string) => {
  const langCode = lang.split('-')[0]; // 'en-US' -> 'en'
  return RSS_FEEDS[langCode] || RSS_FEEDS['en'];
};

// Cache for articles with 10 minute expiration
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
  if (link && link !== '#') {
    const hash = link.split('').reduce((acc, char) => {
      return ((acc << 5) - acc) + char.charCodeAt(0);
    }, 0);
    return `${source.replace(/\s/g, '-')}-${Math.abs(hash)}`;
  }
  return `${source.replace(/\s/g, '-')}-${Date.now()}-${Math.random()}`;
};

// Parse RSS feed and convert to Article format
const parseFeed = async (feedUrl: string, source: string, category: 'global' | 'local', language: string): Promise<Article[]> => {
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
      const cleanDescription = item.description?.replace(/<[^>]*>/g, '').trim() || '';
      const articleLink = item.link || item.guid || '#';
      
      // Determine image with fallback strategy
      let imageUrl = item.thumbnail || item.enclosure?.link;
      if (!imageUrl) {
        // Fallback to category-based placeholder
        const placeholders = {
          global: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop',
          local: 'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=800&h=600&fit=crop'
        };
        imageUrl = placeholders[category];
      }
      
      return {
        id: generateArticleId(articleLink, source),
        title: item.title || 'No Title',
        summary: cleanDescription.slice(0, 300) || item.title,
        content: item.content?.replace(/<[^>]*>/g, '') || cleanDescription,
        link: articleLink,
        image: imageUrl,
        source: source,
        publishedAt: new Date(item.pubDate || Date.now()),
        category: category,
        language: language
      };
    });
  } catch (error) {
    console.error(`Error fetching RSS feed from ${source}:`, error);
    return [];
  }
};

// Fetch all feeds for a category
const fetchCategoryFeeds = async (
  category: 'global' | 'local',
  language: string
): Promise<Article[]> => {
  const cacheKey = `${category}-${language}`;
  const cached = articleCache.get(cacheKey);
  
  // Check cache first
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`Using cached data for ${category}-${language} (${cached.articles.length} articles)`);
    return [...cached.articles];
  }

  console.log(`Fetching fresh data for ${category}-${language}...`);
  const feeds = getLanguageFeeds(language)[category];
  const allArticles: Article[] = [];

  // Fetch all feeds in parallel
  const feedPromises = feeds.map(feed => parseFeed(feed.url, feed.source, category, language));
  const results = await Promise.all(feedPromises);
  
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
    console.log(`Fetched and cached ${allArticles.length} articles for ${category}-${language}`);
  }

  return allArticles;
};

// Main function to get articles
export const getArticles = async (
  category: 'all' | 'local' | 'global' = 'all',
  language: string = 'en'
): Promise<Article[]> => {
  try {
    let articles: Article[] = [];

    if (category === 'all') {
      const [global, local] = await Promise.all([
        fetchCategoryFeeds('global', language),
        fetchCategoryFeeds('local', language)
      ]);
      articles = [...global, ...local];
    } else if (category === 'global') {
      articles = await fetchCategoryFeeds('global', language);
    } else if (category === 'local') {
      articles = await fetchCategoryFeeds('local', language);
    }
    
    // Sort by date (newest first)
    articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

    return articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

// Clear cache for refresh
export const clearArticleCache = () => {
  articleCache.clear();
  console.log('Article cache cleared');
};

// Helper function to get relative time display
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString(undefined, { 
    day: 'numeric', 
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
  });
};
