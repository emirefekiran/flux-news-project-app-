import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";
import { Article } from "@/types/article";
import { getArticles, clearArticleCache } from "@/services/rssService";
import { ArticleCard } from "@/components/ArticleCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { SearchBar } from "@/components/SearchBar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";

const STORAGE_KEY_PREFIX = 'flux-shown-articles-';

const Index = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "local" | "global">("all");
  const [shownArticleIds, setShownArticleIds] = useState<Record<string, string[]>>({});
  const [hasMore, setHasMore] = useState(true);

  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0,
    triggerOnce: false,
  });

  // Load shown article IDs from localStorage
  useEffect(() => {
    const loadShownIds = () => {
      const stored: Record<string, string[]> = {};
      ['all', 'local', 'global'].forEach(tab => {
        const key = `${STORAGE_KEY_PREFIX}${tab}`;
        const ids = localStorage.getItem(key);
        stored[tab] = ids ? JSON.parse(ids) : [];
      });
      setShownArticleIds(stored);
    };
    loadShownIds();
  }, []);

  // Save shown article IDs to localStorage
  const saveShownIds = (tab: string, ids: string[]) => {
    const key = `${STORAGE_KEY_PREFIX}${tab}`;
    localStorage.setItem(key, JSON.stringify(ids));
    setShownArticleIds(prev => ({ ...prev, [tab]: ids }));
  };

  const loadArticles = async (tab: "all" | "local" | "global", append: boolean = false) => {
    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }

    try {
      const currentLang = i18n.language;
      const excludeIds = shownArticleIds[tab] || [];
      const data = await getArticles(tab, currentLang, excludeIds);
      
      if (data.length === 0) {
        setHasMore(false);
        if (!append) {
          toast.info(t('noNews'));
        }
      } else {
        const newArticles = append ? [...articles, ...data] : data;
        setArticles(newArticles);
        
        // Track shown article IDs
        const newShownIds = [...excludeIds, ...data.map(a => a.id)];
        saveShownIds(tab, newShownIds);
        
        setHasMore(data.length >= 10);
      }
    } catch (error) {
      toast.error("Failed to load news. Please try again.");
      console.error("Error loading articles:", error);
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  // Load articles when tab changes
  useEffect(() => {
    setArticles([]);
    setHasMore(true);
    loadArticles(activeTab, false);
  }, [activeTab]);

  // Load more articles when scrolling to bottom
  useEffect(() => {
    if (inView && !isLoading && !isLoadingMore && hasMore && articles.length > 0) {
      loadArticles(activeTab, true);
    }
  }, [inView, isLoading, isLoadingMore, hasMore, activeTab]);

  const filteredArticles = useMemo(() => {
    let filtered = articles;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        article =>
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query) ||
          article.source.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [articles, searchQuery]);

  const handleArticleClick = (article: Article) => {
    navigate("/article", { state: { article } });
  };

  const handleRefresh = async () => {
    clearArticleCache();
    setShownArticleIds({});
    ['all', 'local', 'global'].forEach(tab => {
      localStorage.removeItem(`${STORAGE_KEY_PREFIX}${tab}`);
    });
    setArticles([]);
    setHasMore(true);
    await loadArticles(activeTab, false);
    toast.success(t('refresh') + '!');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Flux
          </h1>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              disabled={isLoading}
              className="h-9 w-9"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </Button>
            <SearchBar
              onSearch={setSearchQuery}
              isExpanded={isSearchExpanded}
              onToggle={() => setIsSearchExpanded(!isSearchExpanded)}
            />
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-card border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-3">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="all">{t('tabs.all')}</TabsTrigger>
              <TabsTrigger value="local">{t('tabs.local')}</TabsTrigger>
              <TabsTrigger value="global">{t('tabs.global')}</TabsTrigger>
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
              {searchQuery ? "Arama sonucu bulunamadı" : "Henüz haber yok"}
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
            {hasMore && !searchQuery && (
              <div ref={loadMoreRef} className="py-8 flex justify-center">
                {isLoadingMore && (
                  <div className="flex flex-col items-center gap-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <p className="text-sm text-muted-foreground">{t('loadMore')}</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
