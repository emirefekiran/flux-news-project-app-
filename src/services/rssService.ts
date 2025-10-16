import { Article } from "@/types/article";

// Mock RSS data for testing - will be replaced with actual RSS fetching
const mockArticles: Article[] = [
  {
    id: "1",
    title: "SpaceX Successfully Launches Starship to Orbit",
    summary: "SpaceX has achieved a historic milestone with the successful orbital launch of its Starship spacecraft, marking a new era in space exploration and commercial spaceflight capabilities.",
    link: "https://example.com/spacex-launch",
    image: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&h=400&fit=crop",
    source: "Space News",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    category: "global"
  },
  {
    id: "2",
    title: "Global Markets Rally on Economic Optimism",
    summary: "Stock markets worldwide experienced significant gains as investors responded positively to encouraging economic indicators and corporate earnings reports.",
    link: "https://example.com/markets",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    source: "Financial Times",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    category: "global"
  },
  {
    id: "3",
    title: "New AI Breakthrough in Medical Diagnosis",
    summary: "Researchers have developed an advanced AI system that can detect early-stage diseases with unprecedented accuracy, potentially revolutionizing healthcare diagnostics.",
    link: "https://example.com/ai-medical",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop",
    source: "Tech Review",
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    category: "global"
  },
  {
    id: "4",
    title: "Climate Summit Reaches Historic Agreement",
    summary: "World leaders have signed a groundbreaking accord on climate action, committing to ambitious carbon reduction targets and renewable energy investments.",
    link: "https://example.com/climate",
    image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=400&fit=crop",
    source: "Global News",
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "5",
    title: "Revolutionary Battery Technology Announced",
    summary: "A new solid-state battery design promises to triple electric vehicle range while reducing charging times to under 10 minutes.",
    link: "https://example.com/battery",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&h=400&fit=crop",
    source: "Innovation Daily",
    publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000),
    category: "global"
  },
  {
    id: "6",
    title: "Major Cybersecurity Vulnerability Patched",
    summary: "Tech companies have released emergency security updates addressing a critical vulnerability affecting millions of devices worldwide.",
    link: "https://example.com/security",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
    source: "Security Weekly",
    publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    category: "global"
  }
];

export const fetchArticles = async (): Promise<Article[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return articles from last 8 hours
  const cutoff = new Date(Date.now() - 8 * 60 * 60 * 1000);
  return mockArticles.filter(article => article.publishedAt >= cutoff);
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
