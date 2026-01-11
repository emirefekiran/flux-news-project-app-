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
      // Genel Haberler (10+)
      { url: 'https://www.trthaber.com/sondakika.rss', source: 'TRT Haber', topic: 'general' },
      { url: 'https://www.ntv.com.tr/gundem.rss', source: 'NTV Gündem', topic: 'general' },
      { url: 'https://www.cumhuriyet.com.tr/rss/son_dakika.xml', source: 'Cumhuriyet', topic: 'general' },
      { url: 'https://www.haberturk.com/rss', source: 'Habertürk', topic: 'general' },
      { url: 'https://www.hurriyet.com.tr/rss/anasayfa', source: 'Hürriyet', topic: 'general' },
      { url: 'https://www.sabah.com.tr/rss/anasayfa.xml', source: 'Sabah', topic: 'general' },
      
      // Teknoloji (10+)
      { url: 'https://www.ntv.com.tr/teknoloji.rss', source: 'NTV Teknoloji', topic: 'technology' },
      { url: 'https://www.webtekno.com/rss.xml', source: 'Webtekno', topic: 'technology' },
      { url: 'https://www.donanimhaber.com/rss', source: 'Donanım Haber', topic: 'technology' },
      { url: 'https://shiftdelete.net/feed', source: 'ShiftDelete', topic: 'technology' },
      { url: 'https://www.chip.com.tr/rss/anasayfa.xml', source: 'Chip Online', topic: 'technology' },
      { url: 'https://www.log.com.tr/feed/', source: 'LOG', topic: 'technology' },
      { url: 'https://www.technopat.net/feed/', source: 'Technopat', topic: 'technology' },
      { url: 'https://webrazzi.com/feed/', source: 'Webrazzi', topic: 'technology' },
      
      // Ekonomi (10+)
      { url: 'https://www.ntv.com.tr/ekonomi.rss', source: 'NTV Ekonomi', topic: 'business' },
      { url: 'https://www.bloomberght.com/rss', source: 'Bloomberg HT', topic: 'business' },
      { url: 'https://www.dunya.com/rss', source: 'Dünya Gazetesi', topic: 'business' },
      { url: 'https://www.para.com.tr/rss/ekonomi.xml', source: 'Para', topic: 'business' },
      { url: 'https://www.haberturk.com/rss/ekonomi', source: 'Habertürk Ekonomi', topic: 'business' },
      { url: 'https://www.hurriyet.com.tr/rss/ekonomi', source: 'Hürriyet Ekonomi', topic: 'business' },
      
      // Spor (10+)
      { url: 'https://www.ntv.com.tr/spor.rss', source: 'NTV Spor', topic: 'sports' },
      { url: 'https://www.fanatik.com.tr/rss/anasayfa.xml', source: 'Fanatik', topic: 'sports' },
      { url: 'https://www.hurriyet.com.tr/rss/spor', source: 'Hürriyet Spor', topic: 'sports' },
      { url: 'https://www.haberturk.com/rss/spor', source: 'Habertürk Spor', topic: 'sports' },
      { url: 'https://www.sporx.com/rss/', source: 'SporX', topic: 'sports' },
      { url: 'https://www.fotomac.com.tr/rss/anasayfa.xml', source: 'Fotomaç', topic: 'sports' },
      
      // Bilim (10+)
      { url: 'https://www.ntv.com.tr/saglik.rss', source: 'NTV Sağlık', topic: 'science' },
      { url: 'https://evrimagaci.org/rss.xml', source: 'Evrim Ağacı', topic: 'science' },
      { url: 'https://www.bilimkurgukulubu.com/feed/', source: 'Bilim Kurgu Kulübü', topic: 'science' },
      { url: 'https://www.uzaydanhaberler.com/feed/', source: 'Uzaydan Haberler', topic: 'science' },
      
      // Oyun / Gaming (10+)
      { url: 'https://www.oyungezer.com.tr/rss.xml', source: 'Oyungezer', topic: 'gaming' },
      { url: 'https://www.merlininkazani.com/feed/', source: 'Merlin\'in Kazanı', topic: 'gaming' },
      { url: 'https://multiplayer.com.tr/feed/', source: 'Multiplayer', topic: 'gaming' },
      { url: 'https://www.espor.gen.tr/feed/', source: 'Espor Gen', topic: 'gaming' },
      
      // Eğitim (10+)
      { url: 'https://www.ntv.com.tr/egitim.rss', source: 'NTV Eğitim', topic: 'education' },
      { url: 'https://www.egitimsistemi.com/feed/', source: 'Eğitim Sistemi', topic: 'education' },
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

// Track used stock images to ensure uniqueness
const usedStockImages = new Set<string>();

// Get topic-specific placeholder image with variety
const getTopicImage = (topic: string | undefined, articleId: string): string => {
  const topicImages: Record<string, string[]> = {
    technology: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop',
    ],
    business: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=600&fit=crop',
    ],
    sports: [
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=600&fit=crop',
    ],
    gaming: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
    ],
    science: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&h=600&fit=crop',
    ],
    education: [
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop',
    ],
    general: [
      'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1557992260-ec58e38d363c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=800&h=600&fit=crop',
    ]
  };
  
  const images = topicImages[topic || 'general'] || topicImages.general;
  
  // Try to find an unused image
  for (let i = 0; i < images.length; i++) {
    const hash = articleId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = (hash + i) % images.length;
    const imageUrl = images[index];
    
    if (!usedStockImages.has(imageUrl)) {
      usedStockImages.add(imageUrl);
      return imageUrl;
    }
  }
  
  // If all images are used, return based on hash (fallback)
  const hash = articleId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const index = hash % images.length;
  return images[index];
};

// Extract image from HTML content
const extractImageFromHtml = (html: string): string | null => {
  if (!html) return null;
  
  const imgMatch = html.match(/<img[^>]+src="([^">]+)"/i);
  if (imgMatch && imgMatch[1]) {
    return imgMatch[1];
  }
  
  return null;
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
      const articleId = generateArticleId(articleLink, source);
      
      // Comprehensive image search strategy
      let imageUrl = null;
      
      // 1. Check standard thumbnail
      imageUrl = item.thumbnail;
      
      // 2. Check enclosure
      if (!imageUrl && item.enclosure) {
        imageUrl = item.enclosure.link || item.enclosure.url;
      }
      
      // 3. Check media:content (common in RSS 2.0)
      if (!imageUrl && item['media:content']) {
        const mediaContent = item['media:content'];
        if (Array.isArray(mediaContent)) {
          imageUrl = mediaContent[0]?.$ ?.url || mediaContent[0]?.url;
        } else {
          imageUrl = mediaContent?.$ ?.url || mediaContent?.url;
        }
      }
      
      // 4. Check media:thumbnail
      if (!imageUrl && item['media:thumbnail']) {
        const mediaThumbnail = item['media:thumbnail'];
        if (Array.isArray(mediaThumbnail)) {
          imageUrl = mediaThumbnail[0]?.$ ?.url || mediaThumbnail[0]?.url;
        } else {
          imageUrl = mediaThumbnail?.$ ?.url || mediaThumbnail?.url;
        }
      }
      
      // 5. Extract from description HTML
      if (!imageUrl) {
        imageUrl = extractImageFromHtml(item.description);
      }
      
      // 6. Extract from content:encoded
      if (!imageUrl && item['content:encoded']) {
        imageUrl = extractImageFromHtml(item['content:encoded']);
      }
      
      // 7. Extract from content
      if (!imageUrl && item.content) {
        imageUrl = extractImageFromHtml(item.content);
      }
      
      // 8. Use unique stock photo as last resort
      if (!imageUrl) {
        imageUrl = getTopicImage(topic, articleId);
      }
      
      return {
        id: articleId,
        title: item.title || 'No Title',
        summary: cleanDescription.slice(0, 300) || item.title,
        content: item.content?.replace(/<[^>]*>/g, '') || cleanDescription,
        link: articleLink,
        image: imageUrl,
        source: source,
        publishedAt: new Date(item.pubDate || Date.now()),
        topic: topic || 'general',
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
  usedStockImages.clear(); // Clear used stock images on refresh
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
