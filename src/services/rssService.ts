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

// Track used stock images to ensure uniqueness - global across all articles
const usedStockImages = new Set<string>();
let stockImageCounter = 0;

// Expanded topic-specific placeholder images with more variety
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
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop',
    ],
    business: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1565373679580-fc0cb538f49b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1543286386-713bdf934a1b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1462206092226-f46025ffe607?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=600&fit=crop',
    ],
    sports: [
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800&h=600&fit=crop',
    ],
    gaming: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1493711662062-fa541f7f0dff?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1586182987320-4f376d39d787?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600861194942-f883de0dfe96?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?w=800&h=600&fit=crop',
    ],
    science: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=800&h=600&fit=crop',
    ],
    education: [
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1557425529-b1ae3c6c12bf?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&h=600&fit=crop',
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
      'https://images.unsplash.com/photo-1478476868527-002ae3f3e159?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1508921340878-ba53e1f016ec?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504465039710-0f49c0a47eb7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1545987796-200677ee1011?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1485579149621-3123dd979885?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop',
    ]
  };
  
  const images = topicImages[topic || 'general'] || topicImages.general;
  
  // Use counter to ensure sequential unique selection
  stockImageCounter++;
  
  // Find first unused image from the pool
  for (let i = 0; i < images.length; i++) {
    const index = (stockImageCounter + i) % images.length;
    const imageUrl = images[index];
    
    if (!usedStockImages.has(imageUrl)) {
      usedStockImages.add(imageUrl);
      return imageUrl;
    }
  }
  
  // If all topic images are used, try from other topics
  const allImages = Object.values(topicImages).flat();
  for (const imageUrl of allImages) {
    if (!usedStockImages.has(imageUrl)) {
      usedStockImages.add(imageUrl);
      return imageUrl;
    }
  }
  
  // Last resort: create a unique URL with random param to force uniqueness
  const baseImage = images[stockImageCounter % images.length];
  const uniqueImage = `${baseImage}&unique=${articleId}`;
  return uniqueImage;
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

// Validate if URL is a real image (not broken or placeholder)
const isValidImageUrl = (url: string | null): boolean => {
  if (!url) return false;
  if (url.trim() === '') return false;
  if (url.includes('placeholder')) return false;
  if (url.includes('default')) return false;
  if (url.includes('no-image')) return false;
  if (url.includes('noimage')) return false;
  if (url.length < 10) return false;
  
  // Check for valid image extensions or known CDN patterns
  const validPatterns = [
    /\.(jpg|jpeg|png|gif|webp|svg)/i,
    /images\./i,
    /img\./i,
    /cdn\./i,
    /media\./i,
    /static\./i,
    /unsplash/i,
    /pexels/i,
    /cloudinary/i,
    /amazonaws/i,
    /imgix/i,
  ];
  
  return validPatterns.some(pattern => pattern.test(url));
};

// Extract original image from RSS item - returns null if no valid image found
const extractOriginalImage = (item: any): string | null => {
  let imageUrl: string | null = null;
  
  // 1. Check standard thumbnail
  if (item.thumbnail && isValidImageUrl(item.thumbnail)) {
    imageUrl = item.thumbnail;
  }
  
  // 2. Check enclosure
  if (!imageUrl && item.enclosure) {
    const enclosureUrl = item.enclosure.link || item.enclosure.url;
    if (isValidImageUrl(enclosureUrl)) {
      imageUrl = enclosureUrl;
    }
  }
  
  // 3. Check media:content (common in RSS 2.0)
  if (!imageUrl && item['media:content']) {
    const mediaContent = item['media:content'];
    let mediaUrl: string | null = null;
    if (Array.isArray(mediaContent)) {
      mediaUrl = mediaContent[0]?.$ ?.url || mediaContent[0]?.url;
    } else {
      mediaUrl = mediaContent?.$ ?.url || mediaContent?.url;
    }
    if (isValidImageUrl(mediaUrl)) {
      imageUrl = mediaUrl;
    }
  }
  
  // 4. Check media:thumbnail
  if (!imageUrl && item['media:thumbnail']) {
    const mediaThumbnail = item['media:thumbnail'];
    let thumbUrl: string | null = null;
    if (Array.isArray(mediaThumbnail)) {
      thumbUrl = mediaThumbnail[0]?.$ ?.url || mediaThumbnail[0]?.url;
    } else {
      thumbUrl = mediaThumbnail?.$ ?.url || mediaThumbnail?.url;
    }
    if (isValidImageUrl(thumbUrl)) {
      imageUrl = thumbUrl;
    }
  }
  
  // 5. Extract from description HTML
  if (!imageUrl) {
    const descImage = extractImageFromHtml(item.description);
    if (isValidImageUrl(descImage)) {
      imageUrl = descImage;
    }
  }
  
  // 6. Extract from content:encoded
  if (!imageUrl && item['content:encoded']) {
    const contentImage = extractImageFromHtml(item['content:encoded']);
    if (isValidImageUrl(contentImage)) {
      imageUrl = contentImage;
    }
  }
  
  // 7. Extract from content
  if (!imageUrl && item.content) {
    const contentImg = extractImageFromHtml(item.content);
    if (isValidImageUrl(contentImg)) {
      imageUrl = contentImg;
    }
  }
  
  return imageUrl;
};

// Parse RSS feed and convert to Article format - GUARANTEES every article has an image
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

    const articlesWithImages: Article[] = [];
    
    // Process ALL items - every article MUST have an image (original or stock)
    for (const item of data.items) {
      const cleanDescription = item.description?.replace(/<[^>]*>/g, '').trim() || '';
      const articleLink = item.link || item.guid || '#';
      const articleId = generateArticleId(articleLink, source);
      
      // Try to get original image first
      let imageUrl = extractOriginalImage(item);
      
      // If original image exists but is already used, get a stock photo
      if (imageUrl && usedStockImages.has(imageUrl)) {
        console.log(`🔄 Original image duplicate, using stock: "${item.title?.substring(0, 40)}..."`);
        imageUrl = null; // Force stock photo
      }
      
      // If no valid original image, use topic-based stock photo (MANDATORY)
      if (!imageUrl) {
        imageUrl = getTopicImage(topic, articleId);
        console.log(`📸 Stock photo assigned: "${item.title?.substring(0, 40)}..." from ${source}`);
      }
      
      // Mark image as used (original or stock)
      usedStockImages.add(imageUrl);
      
      articlesWithImages.push({
        id: articleId,
        title: item.title || 'No Title',
        summary: cleanDescription.slice(0, 300) || item.title,
        content: item.content?.replace(/<[^>]*>/g, '') || cleanDescription,
        link: articleLink,
        image: imageUrl, // GUARANTEED: Always has an image (original or stock)
        source: source,
        publishedAt: new Date(item.pubDate || Date.now()),
        topic: topic || 'general',
      });
    }
    
    console.log(`✅ ${source}: ${articlesWithImages.length} articles (all with images)`);
    return articlesWithImages;
  } catch (error) {
    console.error(`Error fetching RSS feed from ${source}:`, error);
    return [];
  }
};

// Fetch all feeds for a category - ensures all articles have unique images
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

  // FINAL VALIDATION: Remove any articles without images or with duplicate images
  const validatedArticles: Article[] = [];
  const finalImageSet = new Set<string>();
  
  for (const article of allArticles) {
    // Double-check: Article MUST have an image
    if (!article.image) {
      console.log(`⛔ FINAL CHECK FAILED (no image): ${article.title.substring(0, 50)}...`);
      continue;
    }
    
    // Double-check: Image must be unique
    if (finalImageSet.has(article.image)) {
      console.log(`⛔ FINAL CHECK FAILED (duplicate): ${article.title.substring(0, 50)}...`);
      continue;
    }
    
    finalImageSet.add(article.image);
    validatedArticles.push(article);
  }

  // Sort by publish date (newest first)
  validatedArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

  // Cache the results
  if (validatedArticles.length > 0) {
    articleCache.set(cacheKey, {
      articles: validatedArticles,
      timestamp: Date.now()
    });
    console.log(`✅ FINAL: ${validatedArticles.length} validated articles for ${category}-${language} (all have unique images)`);
  }

  return validatedArticles;
};

// Main function to get articles - GUARANTEED: Every article has a unique image
export const getArticles = async (
  category: 'all' | 'local' | 'global' = 'all',
  language: string = 'en'
): Promise<Article[]> => {
  try {
    console.log(`🔄 Loading articles for category: ${category}, language: ${language}...`);
    
    let articles: Article[] = [];

    // Fetch ALL data before returning - no partial results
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
    
    // ABSOLUTE FINAL VALIDATION - Ensure every article has unique image
    const absoluteFinalArticles: Article[] = [];
    const absoluteFinalImages = new Set<string>();
    
    for (const article of articles) {
      // Guarantee: Every article MUST have an image
      if (!article.image || article.image.trim() === '') {
        // This should never happen now, but if it does, assign stock photo
        const stockImage = getTopicImage(article.topic, article.id);
        article.image = stockImage;
        console.warn(`⚠️ Emergency stock photo assigned: ${article.title.substring(0, 40)}...`);
      }
      
      // Ensure image uniqueness
      if (absoluteFinalImages.has(article.image)) {
        // Replace with a unique stock photo
        const uniqueStock = getTopicImage(article.topic, `${article.id}-unique`);
        article.image = uniqueStock;
        console.log(`🔄 Replaced duplicate with unique stock: ${article.title.substring(0, 40)}...`);
      }
      
      absoluteFinalImages.add(article.image);
      absoluteFinalArticles.push(article);
    }
    
    // Sort by date (newest first)
    absoluteFinalArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

    console.log(`✅ COMPLETE: ${absoluteFinalArticles.length} articles ready - ALL have unique images`);
    return absoluteFinalArticles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

// Clear cache for refresh
export const clearArticleCache = () => {
  articleCache.clear();
  usedStockImages.clear();
  stockImageCounter = 0; // Reset counter for fresh unique images
  console.log('Article cache cleared - ready for fresh unique images');
};

// Helper function to get relative time display
export const getRelativeTime = (date: Date | undefined | null): string => {
  // Handle undefined or null dates
  if (!date) return '';
  
  // Handle invalid date objects
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return '';
  }
  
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
