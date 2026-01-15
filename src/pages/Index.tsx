import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { RefreshCw, Bookmark } from "lucide-react";
import { Article, generateSlug } from "@/types/article";
import { getArticles, clearArticleCache } from "@/services/rssService";
import { SkeletonCard } from "@/components/SkeletonCard";
import { SearchBar } from "@/components/SearchBar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CategoryFilter, TopicCategory } from "@/components/CategoryFilter";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { AppSidebar } from "@/components/AppSidebar";
import { useSavedArticles } from "@/hooks/useSavedArticles";
import { getRelativeTime } from "@/services/rssService";

const Index = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { isArticleSaved, toggleSaveArticle } = useSavedArticles();
  
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "local" | "global">("all");
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory>("all");

  const loadArticles = async (tab: "all" | "local" | "global", forceRefresh = false) => {
    setIsLoading(true);
    setIsReady(false);
    
    try {
      if (forceRefresh) {
        clearArticleCache();
      }
      const currentLang = i18n.language;
      const data = await getArticles(tab, currentLang);
      setArticles(data);
      
      if (data.length === 0) {
        toast.info(t('noNews'));
      }
    } catch (error) {
      toast.error("Failed to load news. Please try again.");
      console.error("Error loading articles:", error);
    } finally {
      setIsLoading(false);
      setIsReady(true);
    }
  };

  const handleRefresh = () => {
    loadArticles(activeTab, true);
    toast.success(t('refresh'));
  };

  useEffect(() => {
    loadArticles(activeTab);
  }, [activeTab]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      clearArticleCache();
      loadArticles(activeTab);
    }, 2 * 60 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [activeTab]);

  const filteredArticles = useMemo(() => {
    let filtered = articles;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(article => article.topic === selectedCategory);
    }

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
  }, [articles, searchQuery, selectedCategory]);

  const handleArticleClick = (article: Article) => {
    const slug = generateSlug(article.title, article.id);
    navigate(`/article/${slug}`, { state: { article } });
  };

  const handleBookmark = async (e: React.MouseEvent, article: Article) => {
    e.stopPropagation();
    await toggleSaveArticle({
      id: article.id,
      title: article.title,
      source: article.source,
      image: article.image || undefined,
      url: article.link,
    });
  };

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* Sidebar */}
      <AppSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg border-b border-border">
          <div className="px-6 md:px-6 pl-16 md:pl-6 h-14 flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Flux
            </h1>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRefresh}
                disabled={isLoading}
                className="h-9 w-9 rounded-full"
              >
                <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
              <SearchBar
                onSearch={setSearchQuery}
                isExpanded={isSearchExpanded}
                onToggle={() => setIsSearchExpanded(!isSearchExpanded)}
              />
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Tabs and Category Filter */}
        <div className="bg-card border-b border-border">
          <div className="px-6 py-3 space-y-3">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="all">{t('tabs.all')}</TabsTrigger>
                <TabsTrigger value="local">{t('tabs.local')}</TabsTrigger>
                <TabsTrigger value="global">{t('tabs.global')}</TabsTrigger>
              </TabsList>
            </Tabs>
            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
        </div>

        {/* Articles */}
        <main className="flex-1 px-6 py-6">
          {(isLoading || !isReady) ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">
                {searchQuery 
                  ? t('noResults') 
                  : selectedCategory !== 'all' 
                    ? `${t(`categories.${selectedCategory}`)} ${t('noResults').toLowerCase()}`
                    : t('noNews')}
              </p>
              {selectedCategory !== 'all' && (
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setSelectedCategory('all')}
                >
                  {t('categories.all')}
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Card 
                  key={article.id}
                  className="overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg card-shadow"
                  onClick={() => handleArticleClick(article)}
                >
                  <div className="relative w-full h-48 bg-muted overflow-hidden">
                    <img 
                      src={article.image!} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=600&fit=crop';
                      }}
                    />
                  </div>
                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-lg leading-tight line-clamp-2 text-card-foreground">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {article.summary}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                      <span className="font-medium">{article.source}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => handleBookmark(e, article)}
                          className="flex items-center gap-1 transition-colors hover:text-primary"
                          aria-label={isArticleSaved(article.id) ? "Kayıttan kaldır" : "Kaydet"}
                        >
                          <Bookmark 
                            className={`w-4 h-4 transition-all ${isArticleSaved(article.id) ? 'fill-primary text-primary' : ''}`}
                          />
                        </button>
                        <span>{getRelativeTime(article.publishedAt)}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border bg-card/50 py-6 mt-auto">
          <div className="px-6 text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Emir Efe Kıran. All Rights Reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
