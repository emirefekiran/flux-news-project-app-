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
    publishedAt: new Date(Date.now() - 15 * 60 * 1000),
    category: "global"
  },
  {
    id: "g2",
    title: "Global Markets Rally on Economic Optimism",
    summary: "Stock markets worldwide experienced significant gains as investors responded positively to encouraging economic indicators and corporate earnings reports.",
    link: "https://example.com/markets",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    source: "Financial Times",
    publishedAt: new Date(Date.now() - 30 * 60 * 1000),
    category: "global"
  },
  {
    id: "g3",
    title: "New AI Breakthrough in Medical Diagnosis",
    summary: "Researchers have developed an advanced AI system that can detect early-stage diseases with unprecedented accuracy, potentially revolutionizing healthcare diagnostics.",
    link: "https://example.com/ai-medical",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop",
    source: "Tech Review",
    publishedAt: new Date(Date.now() - 45 * 60 * 1000),
    category: "global"
  },
  {
    id: "g4",
    title: "Climate Summit Reaches Historic Agreement",
    summary: "World leaders have signed a groundbreaking accord on climate action, committing to ambitious carbon reduction targets and renewable energy investments.",
    link: "https://example.com/climate",
    image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=400&fit=crop",
    source: "BBC News",
    publishedAt: new Date(Date.now() - 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "g5",
    title: "Revolutionary Battery Technology Announced",
    summary: "A new solid-state battery design promises to triple electric vehicle range while reducing charging times to under 10 minutes.",
    link: "https://example.com/battery",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=400&fit=crop",
    source: "Reuters",
    publishedAt: new Date(Date.now() - 20 * 60 * 1000),
    category: "global"
  },
  {
    id: "g6",
    title: "Major Cybersecurity Vulnerability Patched",
    summary: "Tech companies have released emergency security updates addressing a critical vulnerability affecting millions of devices worldwide.",
    link: "https://example.com/security",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
    source: "CNN",
    publishedAt: new Date(Date.now() - 35 * 60 * 1000),
    category: "global"
  },
  {
    id: "g7",
    title: "Quantum Computing Reaches New Milestone",
    summary: "Scientists achieve quantum supremacy with a 1000-qubit processor, opening doors to solving previously impossible computational problems.",
    link: "https://example.com/quantum",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop",
    source: "The Guardian",
    publishedAt: new Date(Date.now() - 50 * 60 * 1000),
    category: "global"
  },
  {
    id: "g8",
    title: "Olympic Games 2028 Preparations Begin",
    summary: "Los Angeles begins major infrastructure projects in preparation for hosting the 2028 Summer Olympics, promising a sustainable and innovative event.",
    link: "https://example.com/olympics",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop",
    source: "Al Jazeera",
    publishedAt: new Date(Date.now() - 90 * 60 * 1000),
    category: "global"
  },
  {
    id: "g9",
    title: "New Exoplanet Discovery Shows Signs of Water",
    summary: "Astronomers have discovered a potentially habitable exoplanet with strong indicators of liquid water on its surface, located 100 light-years away.",
    link: "https://example.com/exoplanet",
    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&h=400&fit=crop",
    source: "NASA News",
    publishedAt: new Date(Date.now() - 70 * 60 * 1000),
    category: "global"
  },
  {
    id: "g10",
    title: "Global Cryptocurrency Regulation Framework Proposed",
    summary: "International financial bodies announce a comprehensive framework for cryptocurrency regulation, aiming to balance innovation with consumer protection.",
    link: "https://example.com/crypto",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=400&fit=crop",
    source: "Bloomberg",
    publishedAt: new Date(Date.now() - 80 * 60 * 1000),
    category: "global"
  },
  {
    id: "g11",
    title: "World Health Organization Updates Pandemic Guidelines",
    summary: "WHO releases comprehensive new guidelines for pandemic preparedness based on lessons learned from recent global health crises.",
    link: "https://example.com/who-guidelines",
    image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800&h=400&fit=crop",
    source: "Associated Press",
    publishedAt: new Date(Date.now() - 25 * 60 * 1000),
    category: "global"
  },
  {
    id: "g12",
    title: "European Union Approves Digital Services Act",
    summary: "New legislation aims to create a safer digital space and establish accountability for online platforms across EU member states.",
    link: "https://example.com/eu-digital",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    source: "Euronews",
    publishedAt: new Date(Date.now() - 40 * 60 * 1000),
    category: "global"
  },
  {
    id: "g13",
    title: "Antarctic Ice Shelf Shows Unexpected Stability",
    summary: "New research reveals that certain Antarctic ice formations are more resilient to climate change than previously thought.",
    link: "https://example.com/antarctica",
    image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&h=400&fit=crop",
    source: "Nature Journal",
    publishedAt: new Date(Date.now() - 55 * 60 * 1000),
    category: "global"
  },
  {
    id: "g14",
    title: "Asian Markets Lead Global Economic Recovery",
    summary: "Stock exchanges in Tokyo, Hong Kong, and Singapore show strongest gains as regional economies bounce back from recent challenges.",
    link: "https://example.com/asia-markets",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop",
    source: "Nikkei Asia",
    publishedAt: new Date(Date.now() - 10 * 60 * 1000),
    category: "global"
  },
  {
    id: "g15",
    title: "International Space Station Extended to 2030",
    summary: "Partner nations agree to continue ISS operations for another decade, enabling crucial microgravity research and deep space preparation.",
    link: "https://example.com/iss-extension",
    image: "https://images.unsplash.com/photo-1446776709462-d6b525c57bd3?w=800&h=400&fit=crop",
    source: "Space.com",
    publishedAt: new Date(Date.now() - 65 * 60 * 1000),
    category: "global"
  },
  {
    id: "g16",
    title: "Amazon Rainforest Deforestation Rates Drop Significantly",
    summary: "Brazil reports 30% reduction in deforestation as new conservation policies and enforcement measures take effect.",
    link: "https://example.com/amazon-forest",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=400&fit=crop",
    source: "Environmental News",
    publishedAt: new Date(Date.now() - 75 * 60 * 1000),
    category: "global"
  },
  {
    id: "g17",
    title: "World's First Hydrogen-Powered Commercial Flight Completed",
    summary: "Aviation milestone achieved as modified passenger aircraft successfully completes journey using only hydrogen fuel cells.",
    link: "https://example.com/hydrogen-flight",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=400&fit=crop",
    source: "Aviation Week",
    publishedAt: new Date(Date.now() - 5 * 60 * 1000),
    category: "global"
  },
  {
    id: "g18",
    title: "UN Announces Major Hunger Relief Initiative",
    summary: "United Nations launches $5 billion program to address food security challenges in vulnerable regions worldwide.",
    link: "https://example.com/un-hunger",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=400&fit=crop",
    source: "UN News",
    publishedAt: new Date(Date.now() - 85 * 60 * 1000),
    category: "global"
  },
  {
    id: "g19",
    title: "Major Breakthrough in Alzheimer's Treatment Research",
    summary: "Clinical trials show promising results for new drug that significantly slows cognitive decline in early-stage patients.",
    link: "https://example.com/alzheimers",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&h=400&fit=crop",
    source: "Medical Journal",
    publishedAt: new Date(Date.now() - 95 * 60 * 1000),
    category: "global"
  },
  {
    id: "g20",
    title: "Global Education Initiative Reaches 10 Million Students",
    summary: "International program providing free online education to underserved communities celebrates major milestone.",
    link: "https://example.com/education",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=400&fit=crop",
    source: "Education Times",
    publishedAt: new Date(Date.now() - 100 * 60 * 1000),
    category: "global"
  },
  {
    id: "g21",
    title: "Tech Giants Announce Joint AI Safety Initiative",
    summary: "Leading technology companies form coalition to establish industry-wide artificial intelligence safety standards and best practices.",
    link: "https://example.com/ai-safety",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    source: "TechCrunch",
    publishedAt: new Date(Date.now() - 12 * 60 * 1000),
    category: "global"
  },
  {
    id: "g22",
    title: "International Criminal Court Issues Landmark Ruling",
    summary: "ICC delivers historic verdict on environmental crimes, setting precedent for future climate-related prosecutions.",
    link: "https://example.com/icc-ruling",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=400&fit=crop",
    source: "International Law Review",
    publishedAt: new Date(Date.now() - 110 * 60 * 1000),
    category: "global"
  },
  {
    id: "g23",
    title: "World Bank Approves $10B Green Energy Fund",
    summary: "Major investment package aims to accelerate renewable energy projects in developing nations across Africa and Asia.",
    link: "https://example.com/world-bank",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop",
    source: "World Bank News",
    publishedAt: new Date(Date.now() - 18 * 60 * 1000),
    category: "global"
  },
  {
    id: "g24",
    title: "Mediterranean Countries Unite on Marine Protection",
    summary: "Historic agreement signed to create largest protected marine corridor, covering critical biodiversity hotspots.",
    link: "https://example.com/mediterranean",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop",
    source: "Ocean Conservation",
    publishedAt: new Date(Date.now() - 120 * 60 * 1000),
    category: "global"
  },
  {
    id: "g25",
    title: "Nobel Prize Winners Announced in Stockholm",
    summary: "Swedish Academy reveals this year's laureates in physics, chemistry, and medicine for groundbreaking discoveries.",
    link: "https://example.com/nobel",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    source: "Nobel Foundation",
    publishedAt: new Date(Date.now() - 22 * 60 * 1000),
    category: "global"
  },
  {
    id: "g26",
    title: "FIFA World Cup Venues Showcase Sustainability",
    summary: "Tournament organizers unveil carbon-neutral stadiums featuring innovative green technologies and renewable energy.",
    link: "https://example.com/world-cup",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=400&fit=crop",
    source: "FIFA News",
    publishedAt: new Date(Date.now() - 28 * 60 * 1000),
    category: "global"
  },
  {
    id: "g27",
    title: "Global Internet Access Reaches 5 Billion Users",
    summary: "UN telecommunications agency reports significant milestone in digital connectivity, with growth driven by mobile technologies.",
    link: "https://example.com/internet-users",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    source: "ITU News",
    publishedAt: new Date(Date.now() - 32 * 60 * 1000),
    category: "global"
  },
  {
    id: "g28",
    title: "Sahara Desert Solar Project Powers 2 Million Homes",
    summary: "Massive renewable energy installation in North Africa begins supplying clean electricity to European grid via undersea cables.",
    link: "https://example.com/sahara-solar",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop",
    source: "Energy Today",
    publishedAt: new Date(Date.now() - 38 * 60 * 1000),
    category: "global"
  },
  {
    id: "g29",
    title: "International Moon Base Project Receives Funding",
    summary: "Coalition of space agencies secures $50 billion commitment for permanent lunar research station by 2035.",
    link: "https://example.com/moon-base",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&h=400&fit=crop",
    source: "Aerospace Daily",
    publishedAt: new Date(Date.now() - 42 * 60 * 1000),
    category: "global"
  },
  {
    id: "g30",
    title: "Historic Peace Agreement Signed in Geneva",
    summary: "Long-standing regional conflict comes to end as parties agree to comprehensive peace terms after years of negotiations.",
    link: "https://example.com/peace-agreement",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=400&fit=crop",
    source: "UN Peacekeeping",
    publishedAt: new Date(Date.now() - 48 * 60 * 1000),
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
    publishedAt: new Date(Date.now() - 10 * 60 * 1000),
    category: "local"
  },
  {
    id: "l2",
    title: "Türk Teknoloji Şirketi Avrupa'ya Açılıyor",
    summary: "Yerli yazılım şirketi, geliştirdiği yapay zeka çözümleriyle Avrupa pazarına girmeye hazırlanıyor. İlk ofis Berlin'de açılacak.",
    link: "https://example.com/tech-eu",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop",
    source: "TRT Haber",
    publishedAt: new Date(Date.now() - 20 * 60 * 1000),
    category: "local"
  },
  {
    id: "l3",
    title: "Ege'de Yenilenebilir Enerji Yatırımı",
    summary: "Bölgenin en büyük güneş enerjisi santrali inşaatına başlandı. Proje tamamlandığında 100 bin eve elektrik sağlayabilecek.",
    link: "https://example.com/solar",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop",
    source: "Anadolu Ajansı",
    publishedAt: new Date(Date.now() - 30 * 60 * 1000),
    category: "local"
  },
  {
    id: "l4",
    title: "Antalya Turizm Sezonunu Rekorla Kapattı",
    summary: "Yaz sezonunda 15 milyon turisti ağırlayan Antalya, tüm zamanların rekorunu kırdı. Gelecek sezon için rezervasyonlar şimdiden başladı.",
    link: "https://example.com/tourism",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&h=400&fit=crop",
    source: "Hürriyet",
    publishedAt: new Date(Date.now() - 40 * 60 * 1000),
    category: "local"
  },
  {
    id: "l5",
    title: "Ankara'da Bilim Merkezi Açıldı",
    summary: "Çocuklar ve gençler için tasarlanan interaktif bilim merkezi, modern laboratuvarları ve planetaryumuyla hizmete başladı.",
    link: "https://example.com/science-center",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    source: "Sabah",
    publishedAt: new Date(Date.now() - 50 * 60 * 1000),
    category: "local"
  },
  {
    id: "l6",
    title: "İzmir'de Deprem Erken Uyarı Sistemi",
    summary: "Şehir genelinde kurulan yeni sensör ağı sayesinde deprem anında 30 saniye önceden uyarı yapılabilecek.",
    link: "https://example.com/earthquake",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=400&fit=crop",
    source: "Milliyet",
    publishedAt: new Date(Date.now() - 60 * 60 * 1000),
    category: "local"
  },
  {
    id: "l7",
    title: "Türk Sporcular Avrupa Şampiyonasında",
    summary: "Milli atletlerimiz, Avrupa Atletizm Şampiyonası'nda 3 madalya kazanarak tarihi başarıya imza attı.",
    link: "https://example.com/athletics",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=400&fit=crop",
    source: "Fanatik",
    publishedAt: new Date(Date.now() - 15 * 60 * 1000),
    category: "local"
  },
  {
    id: "l8",
    title: "Karadeniz'de Doğal Gaz Keşfi",
    summary: "Yeni yapılan sondaj çalışmaları sonucunda önemli miktarda doğal gaz rezervi tespit edildi. Üretim 2026'da başlayacak.",
    link: "https://example.com/gas",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop",
    source: "Sözcü",
    publishedAt: new Date(Date.now() - 25 * 60 * 1000),
    category: "local"
  },
  {
    id: "l9",
    title: "Bursa'da Elektrikli Otobüs Filosu",
    summary: "Şehir içi ulaşımda çevre dostu dönüşüm: 100 elektrikli otobüs hizmete alındı. Karbon emisyonu yüzde 40 azalacak.",
    link: "https://example.com/ebus",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&h=400&fit=crop",
    source: "Haber Türk",
    publishedAt: new Date(Date.now() - 35 * 60 * 1000),
    category: "local"
  },
  {
    id: "l10",
    title: "Konya'da Teknoloji Vadisi Kuruldu",
    summary: "Genç girişimcileri destekleyecek teknoloji vadisi açıldı. 50 start-up şirketine ofis ve mentorluk desteği sağlanacak.",
    link: "https://example.com/techvalley",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop",
    source: "CNN Türk",
    publishedAt: new Date(Date.now() - 45 * 60 * 1000),
    category: "local"
  },
  {
    id: "l11",
    title: "Trabzon'da Yeni Liman Açıldı",
    summary: "Karadeniz'in en büyük konteyner limanı hizmete girdi. Yıllık 2 milyon konteyner kapasitesiyle bölge ekonomisine büyük katkı sağlayacak.",
    link: "https://example.com/port",
    image: "https://images.unsplash.com/photo-1605745341075-e31df6d1c602?w=800&h=400&fit=crop",
    source: "Habertürk",
    publishedAt: new Date(Date.now() - 5 * 60 * 1000),
    category: "local"
  },
  {
    id: "l12",
    title: "Gaziantep'te Gastronomi Festivali",
    summary: "Dünya mutfaklarını bir araya getiren festival başladı. 30 ülkeden şefler katılıyor, 5 gün boyunca sürecek.",
    link: "https://example.com/gastro-fest",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=400&fit=crop",
    source: "Yeni Şafak",
    publishedAt: new Date(Date.now() - 55 * 60 * 1000),
    category: "local"
  },
  {
    id: "l13",
    title: "Eskişehir'de Tramvay Ağı Genişliyor",
    summary: "Şehrin tramvay ağına 15 km yeni hat ekleniyor. Proje bittiğinde toplam hat uzunluğu 50 km'ye ulaşacak.",
    link: "https://example.com/tramway",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&h=400&fit=crop",
    source: "Star",
    publishedAt: new Date(Date.now() - 65 * 60 * 1000),
    category: "local"
  },
  {
    id: "l14",
    title: "Bodrum'da Deniz Temizliği Projesi",
    summary: "Akdeniz'i koruma kampanyası kapsamında dev temizlik operasyonu düzenlendi. 5 ton atık toplandı.",
    link: "https://example.com/sea-cleanup",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop",
    source: "Posta",
    publishedAt: new Date(Date.now() - 75 * 60 * 1000),
    category: "local"
  },
  {
    id: "l15",
    title: "Samsun'da Lojistik Üssü Açıldı",
    summary: "Karadeniz bölgesinin en büyük lojistik merkezi faaliyete geçti. 2000 kişiye istihdam sağlanacak.",
    link: "https://example.com/logistics",
    image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=400&fit=crop",
    source: "Akşam",
    publishedAt: new Date(Date.now() - 85 * 60 * 1000),
    category: "local"
  },
  {
    id: "l16",
    title: "Mardin'de Tarihi Restorasyon Tamamlandı",
    summary: "UNESCO Dünya Mirası listesindeki tarihi yapıların restorasyonu bitti. Turist sayısında artış bekleniyor.",
    link: "https://example.com/restoration",
    image: "https://images.unsplash.com/photo-1525874684015-58379d421a52?w=800&h=400&fit=crop",
    source: "Takvim",
    publishedAt: new Date(Date.now() - 95 * 60 * 1000),
    category: "local"
  },
  {
    id: "l17",
    title: "Kayseri'de Yapay Zeka Merkezi",
    summary: "Üniversite ve sanayi işbirliğiyle kurulan YZ laboratuvarı açıldı. Bölgesel firmalara ücretsiz danışmanlık verilecek.",
    link: "https://example.com/ai-center",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    source: "Güneş",
    publishedAt: new Date(Date.now() - 12 * 60 * 1000),
    category: "local"
  },
  {
    id: "l18",
    title: "Adana'da Organik Tarım Atağı",
    summary: "Çiftçilere verilen desteklerle organik tarım alanı 3 kat arttı. Ürünler Avrupa pazarına ihraç edilecek.",
    link: "https://example.com/organic-farm",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=400&fit=crop",
    source: "Vatan",
    publishedAt: new Date(Date.now() - 105 * 60 * 1000),
    category: "local"
  },
  {
    id: "l19",
    title: "Muğla'da Orman Yangını Önleme Sistemi",
    summary: "Yapay zeka destekli erken tespit sistemi kuruldu. Yangınlar 5 dakika içinde tespit edilebilecek.",
    link: "https://example.com/fire-prevention",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=800&h=400&fit=crop",
    source: "Türkiye Gazetesi",
    publishedAt: new Date(Date.now() - 115 * 60 * 1000),
    category: "local"
  },
  {
    id: "l20",
    title: "Denizli'de Jeotermal Enerji Yatırımı",
    summary: "Yeni jeotermal santral devreye alındı. 50 bin konutun enerji ihtiyacını karşılayacak kapasitede.",
    link: "https://example.com/geothermal",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=400&fit=crop",
    source: "Yeniçağ",
    publishedAt: new Date(Date.now() - 18 * 60 * 1000),
    category: "local"
  },
  {
    id: "l21",
    title: "Malatya'da Kayısı Hasadı Başladı",
    summary: "Bu yıl rekor beklenen kayısı hasadı başladı. 150 bin ton ürün toplanacak, ihracat hedefi 100 milyon dolar.",
    link: "https://example.com/apricot",
    image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&h=400&fit=crop",
    source: "Yurt Gazetesi",
    publishedAt: new Date(Date.now() - 22 * 60 * 1000),
    category: "local"
  },
  {
    id: "l22",
    title: "Şanlıurfa'da Teknoloji Okulu Açıldı",
    summary: "Gençlere yazılım ve kodlama eğitimi verecek okul hizmete başladı. İlk dönem 500 öğrenci alınacak.",
    link: "https://example.com/tech-school",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=400&fit=crop",
    source: "Karar",
    publishedAt: new Date(Date.now() - 28 * 60 * 1000),
    category: "local"
  },
  {
    id: "l23",
    title: "Diyarbakır'da Yenilenebilir Enerji Fuarı",
    summary: "Güneş ve rüzgar enerjisi sektörünün buluştuğu fuar açıldı. 40 ülkeden 200 firma katılıyor.",
    link: "https://example.com/energy-fair",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop",
    source: "Cumhuriyet",
    publishedAt: new Date(Date.now() - 32 * 60 * 1000),
    category: "local"
  },
  {
    id: "l24",
    title: "Çanakkale'de Rüzgar Enerjisi Santrali",
    summary: "Türkiye'nin en büyük offshore rüzgar santrali inşaatına başlandı. 500 MW kapasiteye sahip olacak.",
    link: "https://example.com/wind-power",
    image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&h=400&fit=crop",
    source: "BirGün",
    publishedAt: new Date(Date.now() - 38 * 60 * 1000),
    category: "local"
  },
  {
    id: "l25",
    title: "Mersin'de Limon İhracatı Rekor Kırdı",
    summary: "Akdeniz limonunda bu yıl 80 ülkeye ihracat yapıldı. Gelir 250 milyon doları buldu.",
    link: "https://example.com/lemon-export",
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?w=800&h=400&fit=crop",
    source: "Evrensel",
    publishedAt: new Date(Date.now() - 42 * 60 * 1000),
    category: "local"
  },
  {
    id: "l26",
    title: "Van'da Turizm Sezonu Erken Başladı",
    summary: "Van Gölü ve tarihi yerler için rezervasyonlar arttı. Hedef 2 milyon turist ağırlamak.",
    link: "https://example.com/van-tourism",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=400&fit=crop",
    source: "Birgün",
    publishedAt: new Date(Date.now() - 48 * 60 * 1000),
    category: "local"
  },
  {
    id: "l27",
    title: "Rize'de Çay Hasadı Başlıyor",
    summary: "Karadeniz'in yeşil altını için hasat sezonu açıldı. 750 bin ton çay toplanması bekleniyor.",
    link: "https://example.com/tea-harvest",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&h=400&fit=crop",
    source: "Oda TV",
    publishedAt: new Date(Date.now() - 52 * 60 * 1000),
    category: "local"
  },
  {
    id: "l28",
    title: "Hatay'da Gastronomi Rotası Oluşturuldu",
    summary: "UNESCO gastronomi şehri Hatay'da yeni turizm rotası belirlendi. 25 farklı mekan kapsıyor.",
    link: "https://example.com/hatay-gastro",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop",
    source: "T24",
    publishedAt: new Date(Date.now() - 58 * 60 * 1000),
    category: "local"
  },
  {
    id: "l29",
    title: "Balıkesir'de Zeytinyağı Rekoltesi Yüksek",
    summary: "Bu sezon 100 bin ton zeytin üretimi bekleniyor. Kalite de geçen yılın üzerinde.",
    link: "https://example.com/olive-oil",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&h=400&fit=crop",
    source: "Gazete Duvar",
    publishedAt: new Date(Date.now() - 62 * 60 * 1000),
    category: "local"
  },
  {
    id: "l30",
    title: "Sakarya'da Otomotiv Yatırımı",
    summary: "Yerli elektrikli araç üretimi için yeni fabrika temeli atıldı. 5000 kişiye istihdam sağlanacak.",
    link: "https://example.com/automotive",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=400&fit=crop",
    source: "Dokuz8 Haber",
    publishedAt: new Date(Date.now() - 68 * 60 * 1000),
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
  
  // Articles already have fresh timestamps, just return them
  return selected;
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
