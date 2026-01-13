import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { RefreshCw, LogOut, User } from "lucide-react";
import { Article, generateSlug } from "@/types/article";
import { getArticles, clearArticleCache } from "@/services/rssService";
import { ArticleCard } from "@/components/ArticleCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { SearchBar } from "@/components/SearchBar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CategoryFilter, TopicCategory } from "@/components/CategoryFilter";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { ProfileEditModal } from "@/components/ProfileEditModal";

const Index = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { signOut, profile, refreshProfile } = useAuth();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false); // NEW: Track when everything is ready
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "local" | "global">("all");
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory>("all");

  const loadArticles = async (tab: "all" | "local" | "global", forceRefresh = false) => {
    setIsLoading(true);
    setIsReady(false); // Not ready until ALL data is loaded
    
    try {
      if (forceRefresh) {
        clearArticleCache();
      }
      const currentLang = i18n.language;
      
      // Wait for ALL articles to load completely
      const data = await getArticles(tab, currentLang);
      
      // Only update state when ALL data is ready
      setArticles(data);
      
      if (data.length === 0) {
        toast.info(t('noNews'));
      }
    } catch (error) {
      toast.error("Failed to load news. Please try again.");
      console.error("Error loading articles:", error);
    } finally {
      setIsLoading(false);
      setIsReady(true); // NOW ready to render
    }
  };

  const handleRefresh = () => {
    loadArticles(activeTab, true);
    toast.success(t('refresh'));
  };

  // Load articles when tab changes
  useEffect(() => {
    loadArticles(activeTab);
  }, [activeTab]);

  // Auto-refresh every 2 hours
  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log('Auto-refreshing articles...');
      clearArticleCache();
      loadArticles(activeTab);
    }, 2 * 60 * 60 * 1000); // 2 hours in milliseconds

    return () => clearInterval(intervalId);
  }, [activeTab]);

  const filteredArticles = useMemo(() => {
    let filtered = articles;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(article => article.topic === selectedCategory);
    }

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
  }, [articles, searchQuery, selectedCategory]);

  const handleArticleClick = (article: Article) => {
    const slug = generateSlug(article.title, article.id);
    navigate(`/article/${slug}`, { state: { article } });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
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
            
            {/* Profile Avatar */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsProfileModalOpen(true)}
              className="h-9 w-9 rounded-full overflow-hidden p-0"
              title="Profili Düzenle"
            >
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="h-5 w-5" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={async () => {
                await signOut();
                toast.success("Çıkış yapıldı");
                navigate("/auth");
              }}
              className="h-9 w-9 rounded-full"
              title="Çıkış Yap"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Tabs and Category Filter */}
      <div className="bg-card border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-3 space-y-3">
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

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 py-6">
        {/* Show skeletons while loading OR not ready */}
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
              <ArticleCard
                key={article.id}
                article={article}
                onClick={() => handleArticleClick(article)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-6 mt-auto">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Emir Efe Kıran. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Profile Edit Modal */}
      <ProfileEditModal
        open={isProfileModalOpen}
        onOpenChange={setIsProfileModalOpen}
        profile={profile}
        onProfileUpdated={refreshProfile}
      />
    </div>
  );
};

export default Index;
