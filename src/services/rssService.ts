import { Article } from "@/types/article";

// Extended news pool for variety - mix of local (Turkish) and global news
const newsPool: Article[] = [
  // Global News
  {
    id: "g1",
    title: "SpaceX Successfully Launches Starship to Orbit",
    summary: "SpaceX has achieved a historic milestone with the successful orbital launch of its Starship spacecraft, marking a new era in space exploration and commercial spaceflight capabilities.",
    link: "https://example.com/spacex-launch",
    image: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&h=400&fit=crop",
    source: "Space News",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g2",
    title: "Global Markets Rally on Economic Optimism",
    summary: "Stock markets worldwide experienced significant gains as investors responded positively to encouraging economic indicators and corporate earnings reports.",
    link: "https://example.com/markets",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    source: "Financial Times",
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g3",
    title: "New AI Breakthrough in Medical Diagnosis",
    summary: "Researchers have developed an advanced AI system that can detect early-stage diseases with unprecedented accuracy, potentially revolutionizing healthcare diagnostics.",
    link: "https://example.com/ai-medical",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop",
    source: "Tech Review",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g4",
    title: "Climate Summit Reaches Historic Agreement",
    summary: "World leaders have signed a groundbreaking accord on climate action, committing to ambitious carbon reduction targets and renewable energy investments.",
    link: "https://example.com/climate",
    image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=400&fit=crop",
    source: "Global News",
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g5",
    title: "Revolutionary Battery Technology Announced",
    summary: "A new solid-state battery design promises to triple electric vehicle range while reducing charging times to under 10 minutes.",
    link: "https://example.com/battery",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=400&fit=crop",
    source: "Innovation Daily",
    publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g6",
    title: "Major Cybersecurity Vulnerability Patched",
    summary: "Tech companies have released emergency security updates addressing a critical vulnerability affecting millions of devices worldwide.",
    link: "https://example.com/security",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
    source: "Security Weekly",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g7",
    title: "Quantum Computing Reaches New Milestone",
    summary: "Scientists achieve quantum supremacy with a 1000-qubit processor, opening doors to solving previously impossible computational problems.",
    link: "https://example.com/quantum",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop",
    source: "Science Today",
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g8",
    title: "Olympic Games 2028 Preparations Begin",
    summary: "Los Angeles begins major infrastructure projects in preparation for hosting the 2028 Summer Olympics, promising a sustainable and innovative event.",
    link: "https://example.com/olympics",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop",
    source: "Sports Global",
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g9",
    title: "New Exoplanet Discovery Shows Signs of Water",
    summary: "Astronomers have discovered a potentially habitable exoplanet with strong indicators of liquid water on its surface, located 100 light-years away.",
    link: "https://example.com/exoplanet",
    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&h=400&fit=crop",
    source: "Space Journal",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g10",
    title: "Global Cryptocurrency Regulation Framework Proposed",
    summary: "International financial bodies announce a comprehensive framework for cryptocurrency regulation, aiming to balance innovation with consumer protection.",
    link: "https://example.com/crypto",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=400&fit=crop",
    source: "Finance World",
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    category: "global"
  },
  
  // Local News (Turkish context)
  {
    id: "l1",
    title: "İstanbul'da Yeni Metro Hattı Açıldı",
    summary: "Şehir içi ulaşımı kolaylaştıracak yeni metro hattı törenle hizmete açıldı. Hat, günde 500 bin yolcuya hizmet verebilecek kapasiteye sahip.",
    link: "https://example.com/metro",
    image: "https://images.unsplash.com/photo-1581262177000-8c863c05de49?w=800&h=400&fit=crop",
    source: "NTV",
    publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l2",
    title: "Türk Teknoloji Şirketi Avrupa'ya Açılıyor",
    summary: "Yerli yazılım şirketi, geliştirdiği yapay zeka çözümleriyle Avrupa pazarına girmeye hazırlanıyor. İlk ofis Berlin'de açılacak.",
    link: "https://example.com/tech-eu",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop",
    source: "TRT Haber",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l3",
    title: "Ege'de Yenilenebilir Enerji Yatırımı",
    summary: "Bölgenin en büyük güneş enerjisi santrali inşaatına başlandı. Proje tamamlandığında 100 bin eve elektrik sağlayabilecek.",
    link: "https://example.com/solar",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop",
    source: "Anadolu Ajansı",
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l4",
    title: "Antalya Turizm Sezonunu Rekorla Kapattı",
    summary: "Yaz sezonunda 15 milyon turisti ağırlayan Antalya, tüm zamanların rekorunu kırdı. Gelecek sezon için rezervasyonlar şimdiden başladı.",
    link: "https://example.com/tourism",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&h=400&fit=crop",
    source: "Hürriyet",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l5",
    title: "Ankara'da Bilim Merkezi Açıldı",
    summary: "Çocuklar ve gençler için tasarlanan interaktif bilim merkezi, modern laboratuvarları ve planetaryumuyla hizmete başladı.",
    link: "https://example.com/science-center",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    source: "Sabah",
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l6",
    title: "İzmir'de Deprem Erken Uyarı Sistemi",
    summary: "Şehir genelinde kurulan yeni sensör ağı sayesinde deprem anında 30 saniye önceden uyarı yapılabilecek.",
    link: "https://example.com/earthquake",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=400&fit=crop",
    source: "Milliyet",
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l7",
    title: "Türk Sporcular Avrupa Şampiyonasında",
    summary: "Milli atletlerimiz, Avrupa Atletizm Şampiyonası'nda 3 madalya kazanarak tarihi başarıya imza attı.",
    link: "https://example.com/athletics",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=400&fit=crop",
    source: "Fanatik",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l8",
    title: "Karadeniz'de Doğal Gaz Keşfi",
    summary: "Yeni yapılan sondaj çalışmaları sonucunda önemli miktarda doğal gaz rezervi tespit edildi. Üretim 2026'da başlayacak.",
    link: "https://example.com/gas",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop",
    source: "Sözcü",
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l9",
    title: "Bursa'da Elektrikli Otobüs Filosu",
    summary: "Şehir içi ulaşımda çevre dostu dönüşüm: 100 elektrikli otobüs hizmete alındı. Karbon emisyonu yüzde 40 azalacak.",
    link: "https://example.com/ebus",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&h=400&fit=crop",
    source: "Haber Türk",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l10",
    title: "Konya'da Teknoloji Vadisi Kuruldu",
    summary: "Genç girişimcileri destekleyecek teknoloji vadisi açıldı. 50 start-up şirketine ofis ve mentorluk desteği sağlanacak.",
    link: "https://example.com/techvalley",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop",
    source: "CNN Türk",
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    category: "local"
  }
];

// Shuffle array helper
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const fetchArticles = async (
  excludeIds: string[] = [], 
  category: "all" | "local" | "global" = "all"
): Promise<Article[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // First filter by category
  let categoryPool = newsPool;
  if (category !== "all") {
    categoryPool = newsPool.filter(article => article.category === category);
  }
  
  // Then filter out already shown articles
  const availableArticles = categoryPool.filter(article => !excludeIds.includes(article.id));
  
  // If we've shown all articles in this category, reset and use all from category
  const poolToUse = availableArticles.length > 0 ? availableArticles : categoryPool;
  
  // Shuffle and select random articles (15-25 articles per fetch for infinite scroll)
  const shuffled = shuffleArray(poolToUse);
  const count = Math.floor(Math.random() * 11) + 15; // Random between 15-25
  const selected = shuffled.slice(0, count);
  
  // Update timestamps to be recent
  const articlesWithFreshDates = selected.map((article, index) => ({
    ...article,
    publishedAt: new Date(Date.now() - (index + 1) * 60 * 60 * 1000), // Spread over last few hours
  }));
  
  // Filter to last 8 hours
  const cutoff = new Date(Date.now() - 8 * 60 * 60 * 1000);
  return articlesWithFreshDates.filter(article => article.publishedAt >= cutoff);
};

export const getRelativeTime = (date: Date): string => {
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
};
