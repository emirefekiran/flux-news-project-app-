import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Article } from "@/types/article";
import { fetchArticles } from "@/services/rssService";
import { ArticleCard } from "@/components/ArticleCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { SearchBar } from "@/components/SearchBar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "local" | "global">("all");
  const [shownArticleIds, setShownArticleIds] = useState<Set<string>>(new Set());
  const observerTarget = useRef<HTMLDivElement>(null);

  const loadArticles = async () => {
    setIsLoading(true);
    setShownArticleIds(new Set()); // Reset shown IDs on refresh
    try {
      const data = await fetchArticles([]);
      setArticles(data);
      setShownArticleIds(new Set(data.map(a => a.id)));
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
      const excludeIds = Array.from(shownArticleIds);
      const newData = await fetchArticles(excludeIds);
      setArticles(prev => [...prev, ...newData]);
      setShownArticleIds(prev => new Set([...prev, ...newData.map(a => a.id)]));
    } catch (error) {
      console.error("Error loading more articles:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, shownArticleIds]);

  useEffect(() => {
    loadArticles();
  }, []);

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

    // Filter by tab
    if (activeTab !== "all") {
      filtered = filtered.filter(article => article.category === activeTab);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        article =>
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [articles, activeTab, searchQuery]);

  const handleArticleClick = (article: Article) => {
    navigate("/article", { state: { article } });
  };

  const handleRefresh = () => {
    toast.promise(loadArticles(), {
      loading: "Refreshing...",
      success: "Articles updated",
      error: "Failed to refresh",
    });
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
            <SearchBar
              onSearch={setSearchQuery}
              isExpanded={isSearchExpanded}
              onToggle={() => setIsSearchExpanded(!isSearchExpanded)}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              disabled={isLoading}
            >
              <RefreshCw className={`h-5 w-5 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
          </div>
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
