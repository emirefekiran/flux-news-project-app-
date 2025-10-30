import { Article } from "@/types/article";
import { supabase } from "@/integrations/supabase/client";

// Get browser language
const getBrowserLanguage = (): string => {
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith('tr')) return 'tr';
  return 'en';
};

// Cache for translations
const translationCache = new Map<string, string>();

// Helper to detect if text is in English
const isEnglish = (text: string): boolean => {
  const englishIndicators = /\b(the|is|and|to|of|in|for|with|on|at|by|from|that|this|will|can|has|have)\b/i;
  const turkishChars = /[şğüöçıİ]/;
  
  // If has Turkish characters, it's Turkish
  if (turkishChars.test(text)) return false;
  
  // Check for English indicators
  return englishIndicators.test(text);
};

// Helper function for retry with exponential backoff
const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  initialDelay = 1000
): Promise<T | null> => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      if (error?.message?.includes('429') || error?.message?.includes('rate limit')) {
        if (i === maxRetries - 1) {
          console.warn('Max retries reached for rate limit');
          return null;
        }
        const delay = initialDelay * Math.pow(2, i);
        console.log(`Rate limited, retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
  return null;
};

// Translate text based on target language
const translateText = async (text: string, targetLang: 'tr' | 'en'): Promise<string> => {
  // Check if already in target language
  const textIsEnglish = isEnglish(text);
  if ((targetLang === 'en' && textIsEnglish) || (targetLang === 'tr' && !textIsEnglish)) {
    return text;
  }

  // Check cache
  const cacheKey = `${text}_${targetLang}`;
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!;
  }

  try {
    const result = await retryWithBackoff(async () => {
      const { data, error } = await supabase.functions.invoke('translate-summary', {
        body: { text, targetLang, action: 'translate' }
      });

      if (error) throw error;
      return data;
    });

    if (!result) {
      console.warn('Translation failed after retries, using original text');
      return text;
    }

    const translated = result.translatedText || text;
    translationCache.set(cacheKey, translated);
    return translated;
  } catch (error) {
    console.error('Translation failed:', error);
    return text;
  }
};

// Summarize text in target language
const summarizeText = async (text: string, targetLang: 'tr' | 'en'): Promise<string> => {
  const cacheKey = `summary_${text}_${targetLang}`;
  
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)!;
  }

  try {
    const result = await retryWithBackoff(async () => {
      const { data, error } = await supabase.functions.invoke('translate-summary', {
        body: { text, targetLang, action: 'summarize' }
      });

      if (error) throw error;
      return data;
    });

    if (!result) {
      console.warn('Summarization failed after retries, using original text');
      return text.slice(0, 150) + '...';
    }

    const summarized = result.translatedText || text;
    translationCache.set(cacheKey, summarized);
    return summarized;
  } catch (error) {
    console.error('Summarization failed:', error);
    return text.slice(0, 150) + '...';
  }
};

// Helper to generate detailed content for articles
const generateContent = (summary: string, category: string, language: 'en' | 'tr' = 'en'): string => {
  const additionalParagraphsEn = [
    `This development represents a significant milestone in the ${category} sector. Experts have been closely monitoring the situation, and early indicators suggest that this could have far-reaching implications for the industry as a whole.`,
    `According to sources familiar with the matter, stakeholders have expressed cautious optimism about the potential outcomes. The announcement has already begun to generate substantial interest among professionals and enthusiasts alike.`,
    `Industry analysts predict that this could mark the beginning of a new era. Historical precedents suggest that similar developments have led to transformative changes in how we approach related challenges and opportunities.`,
    `Key figures in the field have weighed in on the implications, with many highlighting the innovative approaches being employed. The consensus appears to be that this represents a step forward, though challenges undoubtedly remain.`,
    `Looking ahead, observers will be watching closely to see how events unfold. The coming weeks and months will be crucial in determining the long-term impact and whether early promises are fulfilled.`,
    `Stakeholders across the spectrum have begun preparing for the potential ramifications. Organizations are already adjusting their strategies to account for these new developments.`,
    `The broader context of this announcement cannot be overlooked. It comes at a time when the sector is experiencing unprecedented change and innovation across multiple fronts.`,
    `Experts emphasize that while the immediate effects are noteworthy, the true significance may only become apparent over time. Historical analysis suggests that initial reactions often evolve as more information becomes available.`
  ];
  
  const additionalParagraphsTr = [
    `Bu gelişme ${category} sektöründe önemli bir dönüm noktasını temsil ediyor. Uzmanlar durumu yakından takip ediyor ve ilk göstergeler bunun sektör genelinde geniş kapsamlı etkileri olabileceğini gösteriyor.`,
    `Konuya yakın kaynaklar, paydaşların potansiyel sonuçlar konusunda temkinli iyimserlik ifade ettiğini belirtiyor. Duyuru, profesyoneller ve meraklılar arasında önemli ilgi uyandırmaya başladı.`,
    `Sektör analistleri bunun yeni bir dönemin başlangıcı olabileceğini öngörüyor. Tarihsel örnekler, benzer gelişmelerin ilgili zorluklar ve fırsatlara nasıl yaklaştığımızda dönüştürücü değişikliklere yol açtığını gösteriyor.`,
    `Alandaki önemli isimler, birçoğu kullanılan yenilikçi yaklaşımları vurgulayarak, etkileri üzerine görüşlerini paylaştı. Genel kanı bunun bir ilerleme olduğu yönünde, ancak zorlukların devam ettiği de bir gerçek.`,
    `İleriye bakıldığında, gözlemciler olayların nasıl gelişeceğini yakından izleyecek. Önümüzdeki haftalar ve aylar, uzun vadeli etkiyi ve erken vaatlerin yerine getirilip getirilmeyeceğini belirlemede kritik olacak.`,
    `Paydaşlar potansiyel sonuçlara hazırlanmaya başladı. Kuruluşlar bu yeni gelişmeleri hesaba katmak için stratejilerini şimdiden ayarlıyor.`,
    `Bu duyurunun daha geniş bağlamı göz ardı edilemez. Sektörün birçok alanda eşi benzeri görülmemiş değişim ve yenilik yaşadığı bir dönemde gerçekleşiyor.`,
    `Uzmanlar, acil etkilerin dikkate değer olsa da, gerçek önemin ancak zamanla ortaya çıkabileceğini vurguluyor. Tarihsel analiz, ilk tepkilerin daha fazla bilgi edindikçe değiştiğini gösteriyor.`
  ];

  const paragraphs = language === 'tr' ? additionalParagraphsTr : additionalParagraphsEn;
  const additionalParagraphs = [
    `This development represents a significant milestone in the ${category} sector. Experts have been closely monitoring the situation, and early indicators suggest that this could have far-reaching implications for the industry as a whole.`,
    `According to sources familiar with the matter, stakeholders have expressed cautious optimism about the potential outcomes. The announcement has already begun to generate substantial interest among professionals and enthusiasts alike.`,
    `Industry analysts predict that this could mark the beginning of a new era. Historical precedents suggest that similar developments have led to transformative changes in how we approach related challenges and opportunities.`,
    `Key figures in the field have weighed in on the implications, with many highlighting the innovative approaches being employed. The consensus appears to be that this represents a step forward, though challenges undoubtedly remain.`,
    `Looking ahead, observers will be watching closely to see how events unfold. The coming weeks and months will be crucial in determining the long-term impact and whether early promises are fulfilled.`,
    `Stakeholders across the spectrum have begun preparing for the potential ramifications. Organizations are already adjusting their strategies to account for these new developments.`,
    `The broader context of this announcement cannot be overlooked. It comes at a time when the sector is experiencing unprecedented change and innovation across multiple fronts.`,
    `Experts emphasize that while the immediate effects are noteworthy, the true significance may only become apparent over time. Historical analysis suggests that initial reactions often evolve as more information becomes available.`
  ];
  
  // Select 3-5 random paragraphs to create varied content
  const numParagraphs = Math.floor(Math.random() * 3) + 3;
  const selectedParagraphs = [...paragraphs]
    .sort(() => Math.random() - 0.5)
    .slice(0, numParagraphs);
  
  return selectedParagraphs.join('\n\n');
};

// Extended news pool with 120 articles
const newsPool: Article[] = [
  // Global News (60 articles)
  {
    id: "g1",
    title: "SpaceX Successfully Launches Starship to Orbit",
    summary: "SpaceX has achieved a historic milestone with the successful orbital launch of its Starship spacecraft, marking a new era in space exploration and commercial spaceflight capabilities.",
    content: "SpaceX has achieved a historic milestone with the successful orbital launch of its Starship spacecraft. The launch, which took place from the company's Starbase facility in Texas, marks a significant achievement in the company's ambitious plans for interplanetary travel.\n\nThe Starship vehicle performed flawlessly throughout its ascent, with all systems functioning as expected. This success comes after years of development and several test flights that provided valuable data for the engineering team.\n\nCEO Elon Musk expressed his excitement about the achievement, stating that this represents a crucial step toward making life multiplanetary. The spacecraft is designed to carry both crew and cargo to destinations including the Moon and Mars.\n\nThe successful orbital flight demonstrates the viability of the fully reusable launch system, which could dramatically reduce the cost of space access. Industry experts believe this could revolutionize space exploration and commercial spaceflight.\n\nNASA has been closely watching these developments, as Starship is slated to play a key role in the Artemis program's lunar landing missions. The agency congratulated SpaceX on this achievement.\n\nThe implications extend beyond government programs, with potential applications in satellite deployment, space tourism, and point-to-point Earth travel. Several companies have already expressed interest in booking flights.",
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
    content: generateContent("Stock markets rally with strong economic indicators", "financial"),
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
    content: "A team of international researchers has announced a groundbreaking development in artificial intelligence for medical diagnostics. The new system demonstrates remarkable accuracy in detecting early-stage diseases, often before traditional diagnostic methods can identify them.\n\nThe AI model was trained on millions of medical images and patient records, using advanced deep learning algorithms. During clinical trials, it achieved a 95% accuracy rate in detecting various conditions including cancers, cardiovascular diseases, and neurological disorders.\n\nDr. Sarah Chen, lead researcher on the project, explained that the system can analyze complex patterns that human doctors might miss. This doesn't replace medical professionals but rather augments their capabilities, allowing for earlier intervention and better patient outcomes.\n\nThe technology has been tested across multiple hospitals in different countries, with consistently impressive results. Healthcare providers are particularly excited about its potential to improve screening programs and reduce diagnostic delays.\n\nRegulatory approval processes are already underway in several countries. If approved, the system could be deployed in hospitals within the next 18 months.\n\nEthical considerations around AI in healthcare remain important, with researchers emphasizing the need for transparency and human oversight in all diagnostic decisions.",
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
    content: generateContent("Historic climate agreement signed by world leaders", "environmental"),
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
    content: generateContent("Revolutionary battery technology for electric vehicles", "technology"),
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
    content: generateContent("Critical cybersecurity vulnerability addressed", "technology"),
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
    content: generateContent("Quantum computing breakthrough achieved", "science"),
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
    content: generateContent("Los Angeles prepares for 2028 Olympics", "sports"),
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
    content: generateContent("Potentially habitable exoplanet discovered", "space"),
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
    content: generateContent("New cryptocurrency regulation framework", "financial"),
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
    content: generateContent("WHO updates pandemic preparedness guidelines", "health"),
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
    content: generateContent("EU Digital Services Act approved", "policy"),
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
    content: generateContent("Antarctic ice shelf research findings", "environment"),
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
    content: generateContent("Asian markets lead economic recovery", "financial"),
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
    content: generateContent("ISS operations extended to 2030", "space"),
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
    content: generateContent("Amazon deforestation rates decrease", "environment"),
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
    content: generateContent("First hydrogen-powered commercial flight", "aviation"),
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
    content: generateContent("UN hunger relief initiative launched", "humanitarian"),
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
    content: generateContent("Alzheimer's treatment breakthrough", "medical"),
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
    content: generateContent("Global education initiative milestone", "education"),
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
    content: generateContent("Tech giants form AI safety coalition", "technology"),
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
    content: generateContent("ICC landmark environmental ruling", "legal"),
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
    content: generateContent("World Bank green energy fund", "financial"),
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
    content: generateContent("Mediterranean marine protection agreement", "environment"),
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
    content: generateContent("Nobel Prize winners announced", "science"),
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
    content: generateContent("Sustainable FIFA World Cup venues", "sports"),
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
    content: generateContent("Global internet users reach 5 billion", "technology"),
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
    content: generateContent("Sahara solar project milestone", "energy"),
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
    content: generateContent("Moon base project funding secured", "space"),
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
    content: generateContent("Historic peace agreement in Geneva", "politics"),
    link: "https://example.com/peace-agreement",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=400&fit=crop",
    source: "UN Peacekeeping",
    publishedAt: new Date(Date.now() - 48 * 60 * 1000),
    category: "global"
  },
  {
    id: "g31",
    title: "Breakthrough in Fusion Energy Research",
    summary: "Scientists achieve net energy gain in fusion reaction, marking crucial step toward clean unlimited power.",
    content: generateContent("Fusion energy breakthrough", "science"),
    link: "https://example.com/fusion",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    source: "Science Daily",
    publishedAt: new Date(Date.now() - 52 * 60 * 1000),
    category: "global"
  },
  {
    id: "g32",
    title: "Global Tech Summit Showcases AI Innovations",
    summary: "Industry leaders gather to demonstrate cutting-edge artificial intelligence applications across sectors.",
    content: generateContent("Global tech summit highlights", "technology"),
    link: "https://example.com/tech-summit",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop",
    source: "Tech Times",
    publishedAt: new Date(Date.now() - 58 * 60 * 1000),
    category: "global"
  },
  {
    id: "g33",
    title: "International Coral Reef Restoration Project",
    summary: "Marine biologists launch ambitious program to regenerate damaged coral ecosystems in tropical waters.",
    content: generateContent("Coral reef restoration initiative", "environment"),
    link: "https://example.com/coral",
    image: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=800&h=400&fit=crop",
    source: "Marine Biology",
    publishedAt: new Date(Date.now() - 62 * 60 * 1000),
    category: "global"
  },
  {
    id: "g34",
    title: "Global Semiconductor Shortage Eases",
    summary: "Industry analysts report significant improvement in chip availability as new manufacturing capacity comes online.",
    content: generateContent("Semiconductor shortage improves", "technology"),
    link: "https://example.com/chips",
    image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&h=400&fit=crop",
    source: "Industry Week",
    publishedAt: new Date(Date.now() - 68 * 60 * 1000),
    category: "global"
  },
  {
    id: "g35",
    title: "New Global Trade Agreement Finalized",
    summary: "Major economies sign comprehensive trade pact aimed at reducing tariffs and boosting economic cooperation.",
    content: generateContent("Global trade agreement signed", "economics"),
    link: "https://example.com/trade",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
    source: "Economic Times",
    publishedAt: new Date(Date.now() - 72 * 60 * 1000),
    category: "global"
  },
  
  // Local News (Turkish context) - 60 articles
  {
    id: "l1",
    title: "İstanbul'da Yeni Metro Hattı Açıldı",
    summary: "Şehir içi ulaşımı kolaylaştıracak yeni metro hattı törenle hizmete açıldı. Hat, günde 500 bin yolcuya hizmet verebilecek kapasiteye sahip.",
    content: "İstanbul'un ulaşım altyapısına önemli bir yatırım daha eklendi. Yeni metro hattı, şehrin iki önemli bölgesini birbirine bağlayarak günlük 500 bin yolcuya hizmet verecek kapasiteye sahip.\n\nAçılış törenine katılan Ulaştırma Bakanı, projenin şehir trafiğini rahatlatacağını ve vatandaşların zaman tasarrufu yapmasını sağlayacağını belirtti. Hat, toplamda 15 istasyondan oluşuyor ve 25 kilometre uzunluğunda.\n\nProje kapsamında en son teknoloji kullanıldı. Trenler tam otomatik sistemle çalışacak ve yüksek güvenlik standartlarına sahip. İstasyonlar engelsiz erişim düşünülerek tasarlandı.\n\nYerli üretim vagonlar kullanılan hatta, elektrik tüketimini azaltan enerji geri kazanım sistemi de bulunuyor. Bu sayede hem ekonomik hem de çevre dostu bir ulaşım alternatifi sunuluyor.\n\nİlk hafta ücretsiz olacak metro hattı, vatandaşlardan büyük ilgi görüyor. Uzmanlar, hattın devreye girmesiyle bölgedeki trafik yoğunluğunun yüzde 30 azalmasını bekliyor.",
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
    content: generateContent("Türk teknoloji şirketi Avrupa'ya açılıyor", "teknoloji", "tr"),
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
    content: generateContent("Ege'de büyük güneş enerjisi santrali", "enerji", "tr"),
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
    content: generateContent("Antalya turizm rekoru kırdı", "turizm", "tr"),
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
    content: generateContent("Ankara'da yeni bilim merkezi", "eğitim", "tr"),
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
    content: generateContent("İzmir deprem erken uyarı sistemi", "teknoloji", "tr"),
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
    content: generateContent("Türk atletler Avrupa'da başarı", "spor", "tr"),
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
    content: generateContent("Karadeniz'de doğal gaz bulundu", "enerji", "tr"),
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
    content: generateContent("Bursa elektrikli otobüs filosu", "ulaşım"),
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
    content: generateContent("Konya'da teknoloji vadisi açıldı", "girişim"),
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
    content: generateContent("Trabzon limanı açıldı", "ekonomi"),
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
    content: generateContent("Gaziantep gastronomi festivali", "kültür"),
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
    content: generateContent("Eskişehir tramvay ağı genişliyor", "ulaşım"),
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
    content: generateContent("Bodrum deniz temizliği", "çevre"),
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
    content: generateContent("Samsun lojistik merkezi", "ekonomi"),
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
    content: generateContent("Mardin tarihi restorasyon tamamlandı", "turizm"),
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
    content: generateContent("Kayseri yapay zeka merkezi", "teknoloji"),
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
    content: generateContent("Adana organik tarım atağı", "tarım"),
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
    content: generateContent("Muğla orman yangını önleme sistemi", "teknoloji"),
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
    content: generateContent("Denizli jeotermal enerji yatırım", "enerji"),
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
    content: generateContent("Malatya kayısı hasadı başladı", "turizm"),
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
    content: generateContent("Şanlıurfa teknoloji okulu", "eğitim"),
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
    content: generateContent("Diyarbakır yenilenebilir enerji fuar", "enerji"),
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
    content: generateContent("Çanakkale rüzgar enerjisi santrali", "enerji"),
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
    content: generateContent("Mersin limon ihracatı rekor kırdı", "turizm"),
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
    content: generateContent("Van turizm sezonu erken başladı", "turizm"),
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
    content: generateContent("Rize çay hasadı başladı", "tarım"),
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
    content: generateContent("Hatay gastronomi rotası", "turizm"),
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
    content: generateContent("Balıkesir zeytinyağı rekoltesi", "tarım"),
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
    content: generateContent("Sakarya otomotiv yatırım", "teknoloji"),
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
  // Simulate network delay (reduced from 800ms to 300ms)
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const browserLang = getBrowserLanguage() as 'tr' | 'en';
  
  // First filter by category
  let categoryPool = newsPool;
  if (category !== "all") {
    categoryPool = newsPool.filter(article => article.category === category);
  }
  
  // Then filter out already shown articles
  const availableArticles = categoryPool.filter(article => !excludeIds.includes(article.id));
  
  // If we've shown all articles in this category, reset and use all from category
  const poolToUse = availableArticles.length > 0 ? availableArticles : categoryPool;
  
  // Shuffle and select random articles (8-12 articles per fetch)
  const shuffled = shuffleArray(poolToUse);
  const count = Math.floor(Math.random() * 5) + 8; // Random between 8-12
  const selected = shuffled.slice(0, Math.min(count, poolToUse.length));
  
  // Process articles in smaller batches to avoid rate limiting (2 articles = 4 API calls max)
  const batchSize = 2;
  const processedArticles: Article[] = [];
  
  for (let i = 0; i < selected.length; i += batchSize) {
    const batch = selected.slice(i, i + batchSize);
    
    const batchResults = await Promise.all(
      batch.map(async (article) => {
        try {
          const [translatedSummary, shortSummary] = await Promise.all([
            translateText(article.summary, browserLang),
            summarizeText(article.summary, browserLang)
          ]);
          
          return { 
            ...article, 
            summary: translatedSummary,
            shortSummary 
          };
        } catch (error) {
          console.error(`Error processing article ${article.id}:`, error);
          return { 
            ...article, 
            shortSummary: article.summary.slice(0, 100) + '...'
          };
        }
      })
    );
    
    processedArticles.push(...batchResults);
    
    // Longer delay between batches to respect rate limits
    if (i + batchSize < selected.length) {
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
  }
  
  return processedArticles;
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
