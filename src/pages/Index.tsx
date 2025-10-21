import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Article } from "@/types/article";
import { fetchArticles } from "@/services/rssService";
import { ArticleCard } from "@/components/ArticleCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { SearchBar } from "@/components/SearchBar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import fluxLogo from "@/assets/flux-logo.png";

const STORAGE_KEY = "flux_shown_articles";

const Index = () => {
  const navigate = useNavigate();
  
  // Load shown IDs from localStorage
  const loadShownIds = (): { all: Set<string>, local: Set<string>, global: Set<string> } => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          all: new Set(parsed.all || []),
          local: new Set(parsed.local || []),
          global: new Set(parsed.global || [])
        };
      }
    } catch (e) {
      console.error("Error loading shown IDs:", e);
    }
    return { all: new Set(), local: new Set(), global: new Set() };
  };

  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "local" | "global">("all");
  const [shownArticleIds, setShownArticleIds] = useState(loadShownIds());
  const observerTarget = useRef<HTMLDivElement>(null);

  // Save shown IDs to localStorage
  const saveShownIds = (ids: { all: Set<string>, local: Set<string>, global: Set<string> }) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        all: Array.from(ids.all),
        local: Array.from(ids.local),
        global: Array.from(ids.global)
      }));
    } catch (e) {
      console.error("Error saving shown IDs:", e);
    }
  };

  const loadArticles = async (tab: "all" | "local" | "global") => {
    setIsLoading(true);
    try {
      const excludeIds = Array.from(shownArticleIds[tab]);
      const data = await fetchArticles(excludeIds, tab);
      setArticles(data);
      
      // Update shown IDs for this tab
      const newShownIds = { ...shownArticleIds };
      data.forEach(article => newShownIds[tab].add(article.id));
      setShownArticleIds(newShownIds);
      saveShownIds(newShownIds);
    } catch (error) {
      toast.error("Failed to load articles. Please try again.");
      console.error("Error loading articles:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreArticles = useCallback(async () => {
    if (isLoadingMore) return;
    
    setIsLoadingMore(true);
    try {
      const excludeIds = Array.from(shownArticleIds[activeTab]);
      const newData = await fetchArticles(excludeIds, activeTab);
      
      // Double-check for duplicates before adding
      const existingIds = new Set(articles.map(a => a.id));
      const trulyNewArticles = newData.filter(article => !existingIds.has(article.id));
      
      setArticles(prev => [...prev, ...trulyNewArticles]);
      
      // Update shown IDs for current tab
      const newShownIds = { ...shownArticleIds };
      trulyNewArticles.forEach(article => newShownIds[activeTab].add(article.id));
      setShownArticleIds(newShownIds);
      saveShownIds(newShownIds);
    } catch (error) {
      console.error("Error loading more articles:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, shownArticleIds, activeTab, articles]);

  useEffect(() => {
    loadArticles(activeTab);
  }, [activeTab]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !isLoading && !isLoadingMore) {
          loadMoreArticles();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loadMoreArticles, isLoading, isLoadingMore]);

  const filteredArticles = useMemo(() => {
    let filtered = articles;

    // Filter by search only (tab filtering is done in fetchArticles)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        article =>
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [articles, searchQuery]);

  const handleArticleClick = (article: Article) => {
    navigate("/article", { state: { article } });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={fluxLogo} alt="Flux Logo" className="w-8 h-8" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Flux
            </h1>
          </div>
          <SearchBar
            onSearch={setSearchQuery}
            isExpanded={isSearchExpanded}
            onToggle={() => setIsSearchExpanded(!isSearchExpanded)}
          />
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-card border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-3">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="local">Local</TabsTrigger>
              <TabsTrigger value="global">Global</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              {searchQuery ? "No results found" : "No articles available"}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onClick={() => handleArticleClick(article)}
                />
              ))}
            </div>
            {/* Infinite scroll trigger */}
            <div ref={observerTarget} className="h-20 flex items-center justify-center mt-6">
              {isLoadingMore && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Loading more...</span>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
