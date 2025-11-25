import { Article } from "@/types/article";

interface FeedSource {
  url: string;
  source: string;
  topic?: 'technology' | 'business' | 'sports' | 'gaming' | 'science' | 'education' | 'general';
}

// Multi-language RSS feed sources - only verified, trustworthy news sources
const RSS_FEEDS: Record<string, { global: FeedSource[]; local: FeedSource[] }> = {
  en: {
    global: [
      { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News', topic: 'general' },
      { url: 'https://www.theguardian.com/world/rss', source: 'The Guardian', topic: 'general' },
      { url: 'https://rss.cnn.com/rss/edition_world.rss', source: 'CNN', topic: 'general' },
      { url: 'https://feeds.bbci.co.uk/news/technology/rss.xml', source: 'BBC Technology', topic: 'technology' },
      { url: 'https://www.theguardian.com/technology/rss', source: 'The Guardian Tech', topic: 'technology' },
      { url: 'https://feeds.feedburner.com/TechCrunch/', source: 'TechCrunch', topic: 'technology' },
      { url: 'https://www.wired.com/feed/rss', source: 'WIRED', topic: 'technology' },
      { url: 'https://www.theverge.com/rss/index.xml', source: 'The Verge', topic: 'technology' },
      { url: 'https://feeds.bbci.co.uk/news/business/rss.xml', source: 'BBC Business', topic: 'business' },
      { url: 'https://www.theguardian.com/business/rss', source: 'The Guardian Business', topic: 'business' },
      { url: 'https://www.cnbc.com/id/100003114/device/rss/rss.html', source: 'CNBC', topic: 'business' },
      { url: 'https://feeds.bbci.co.uk/sport/rss.xml', source: 'BBC Sport', topic: 'sports' },
      { url: 'https://www.theguardian.com/sport/rss', source: 'The Guardian Sport', topic: 'sports' },
      { url: 'https://www.espn.com/espn/rss/news', source: 'ESPN', topic: 'sports' },
      { url: 'https://www.polygon.com/rss/index.xml', source: 'Polygon', topic: 'gaming' },
      { url: 'https://feeds.arstechnica.com/arstechnica/gaming', source: 'Ars Technica Gaming', topic: 'gaming' },
      { url: 'https://www.sciencedaily.com/rss/all.xml', source: 'Science Daily', topic: 'science' },
      { url: 'https://www.scientificamerican.com/feed/', source: 'Scientific American', topic: 'science' },
    ],
    local: [
      { url: 'https://feeds.bbci.co.uk/news/uk/rss.xml', source: 'BBC UK', topic: 'general' },
      { url: 'https://www.theguardian.com/uk-news/rss', source: 'The Guardian UK', topic: 'general' },
    ]
  },
  tr: {
    global: [
      { url: 'https://www.aljazeera.com/xml/rss/all.xml', source: 'Al Jazeera', topic: 'general' },
      { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News', topic: 'general' },
    ],
    local: [
      { url: 'https://www.trthaber.com/sondakika.rss', source: 'TRT Haber', topic: 'general' },
      { url: 'https://www.ntv.com.tr/gundem.rss', source: 'NTV Gündem', topic: 'general' },
      { url: 'https://www.cumhuriyet.com.tr/rss/son_dakika.xml', source: 'Cumhuriyet', topic: 'general' },
      { url: 'https://www.ntv.com.tr/teknoloji.rss', source: 'NTV Teknoloji', topic: 'technology' },
      { url: 'https://www.ntv.com.tr/ekonomi.rss', source: 'NTV Ekonomi', topic: 'business' },
      { url: 'https://www.ntv.com.tr/spor.rss', source: 'NTV Spor', topic: 'sports' },
      { url: 'https://www.webtekno.com/rss.xml', source: 'Webtekno', topic: 'technology' },
      { url: 'https://www.donanimhaber.com/rss', source: 'Donanım Haber', topic: 'technology' },
    ]
  },
  es: {
    global: [
      { url: 'https://feeds.bbci.co.uk/mundo/rss.xml', source: 'BBC Mundo', topic: 'general' },
      { url: 'https://www.aljazeera.com/xml/rss/all.xml', source: 'Al Jazeera', topic: 'general' },
    ],
    local: [
      { url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada', source: 'El País', topic: 'general' },
      { url: 'https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml', source: 'El Mundo', topic: 'general' },
      { url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/tecnologia/portada', source: 'El País Tecnología', topic: 'technology' },
      { url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/economia/portada', source: 'El País Economía', topic: 'business' },
      { url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/deportes/portada', source: 'El País Deportes', topic: 'sports' },
    ]
  },
  fr: {
    global: [
      { url: 'https://www.france24.com/fr/rss', source: 'France 24', topic: 'general' },
      { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC News', topic: 'general' },
    ],
    local: [
      { url: 'https://www.lemonde.fr/rss/une.xml', source: 'Le Monde', topic: 'general' },
      { url: 'https://www.france24.com/fr/france/rss', source: 'France 24 France', topic: 'general' },
      { url: 'https://www.lemonde.fr/sciences/rss_full.xml', source: 'Le Monde Sciences', topic: 'science' },
      { url: 'https://www.lemonde.fr/sport/rss_full.xml', source: 'Le Monde Sport', topic: 'sports' },
      { url: 'https://www.lemonde.fr/economie/rss_full.xml', source: 'Le Monde Économie', topic: 'business' },
    ]
  },
  ar: {
    global: [
      { url: 'https://www.aljazeera.net/xml/rss/all.xml', source: 'الجزيرة', topic: 'general' },
      { url: 'https://arabic.cnn.com/api/v1/rss/rss.xml', source: 'CNN بالعربية', topic: 'general' },
    ],
    local: [
      { url: 'https://www.aljazeera.net/xml/rss/all.xml', source: 'الجزيرة', topic: 'general' },
      { url: 'https://www.aljazeera.net/rss/RssEconomy.xml', source: 'الجزيرة اقتصاد', topic: 'business' },
      { url: 'https://www.aljazeera.net/rss/RssSport.xml', source: 'الجزيرة رياضة', topic: 'sports' },
    ]
  },
  zh: {
    global: [
      { url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml', source: 'BBC中文', topic: 'general' },
    ],
    local: [
      { url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml', source: 'BBC中文', topic: 'general' },
    ]
  },
  ru: {
    global: [
      { url: 'https://www.bbc.com/russian/news/rss.xml', source: 'BBC Русская служба', topic: 'general' },
    ],
    local: [
      { url: 'https://www.bbc.com/russian/news/rss.xml', source: 'BBC Русская служба', topic: 'general' },
    ]
  },
  hi: {
    global: [
      { url: 'https://www.bbc.com/hindi/rss.xml', source: 'BBC हिंदी', topic: 'general' },
    ],
    local: [
      { url: 'https://www.bbc.com/hindi/india/rss.xml', source: 'BBC हिंदी भारत', topic: 'general' },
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

// Get topic-specific placeholder image
const getTopicImage = (topic?: string): string => {
  const topicImages: Record<string, string> = {
    technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
    business: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
    gaming: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
    science: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
    education: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop',
    general: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop'
  };
  return topicImages[topic || 'general'] || topicImages.general;
};

// Parse RSS feed and convert to Article format
const parseFeed = async (feedUrl: string, source: string, category: 'global' | 'local', language: string, topic?: string): Promise<Article[]> => {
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
      
      // Determine image with topic-specific fallback strategy
      let imageUrl = item.thumbnail || item.enclosure?.link;
      if (!imageUrl) {
        // Use topic-specific placeholder image
        imageUrl = getTopicImage(topic);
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
  const feedPromises = feeds.map(feed => parseFeed(feed.url, feed.source, category, language, feed.topic));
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
