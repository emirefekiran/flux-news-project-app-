import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Article } from "@/types/article";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, ImageIcon, Bookmark, BookmarkCheck } from "lucide-react";
import { getRelativeTime } from "@/services/rssService";
import { useTranslation } from "react-i18next";
import { RichTextRenderer } from "@/components/RichTextRenderer";
import { useSavedArticles } from "@/hooks/useSavedArticles";
import { useAuth } from "@/hooks/useAuth";

const ArticleDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { isArticleSaved, toggleSaveArticle } = useSavedArticles();
  const article = location.state?.article as Article | undefined;

  useEffect(() => {
    if (!article) {
      navigate("/");
    }
  }, [article, navigate]);

  if (!article) return null;

  const handleReadOriginal = () => {
    window.open(article.link, "_blank", "noopener,noreferrer");
  };

  const handleToggleSave = async () => {
    if (!user) return;
    await toggleSaveArticle({
      id: article.id,
      title: article.title,
      source: article.source,
      image: article.image || undefined,
      url: article.link,
    });
  };

  const isSaved = isArticleSaved(article.id);

  // Format content with proper paragraphs and styling
  const formatContent = (content: string | undefined) => {
    if (!content) return null;
    
    // Split by double newlines for paragraphs
    const paragraphs = content.split(/\n\n+/).filter(p => p.trim());
    
    return paragraphs.map((paragraph, index) => (
      <p key={index} className="mb-4 last:mb-0">
        {paragraph.split('\n').map((line, lineIndex) => (
          <span key={lineIndex}>
            {line}
            {lineIndex < paragraph.split('\n').length - 1 && <br />}
          </span>
        ))}
      </p>
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="mr-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Flux
            </h1>
          </div>
          {user && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggleSave}
              className={isSaved ? "text-primary" : ""}
            >
              {isSaved ? (
                <BookmarkCheck className="h-5 w-5" />
              ) : (
                <Bookmark className="h-5 w-5" />
              )}
            </Button>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="container max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        {/* Hero Image */}
        <div className="relative w-full h-64 md:h-96 bg-muted rounded-lg overflow-hidden mb-8 elevated-shadow">
          {article.image ? (
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <ImageIcon className="w-16 h-16 text-muted-foreground" />
            </div>
          )}
        </div>

        {/* Title - Large and Bold */}
        <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-foreground">
          {article.title}
        </h1>

        {/* Metadata - Source, Date, Author */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-8 pb-6 border-b border-border">
          <span className="font-semibold text-primary">{article.source}</span>
          {article.publishedAt && (
            <>
              <span>•</span>
              <span>{getRelativeTime(article.publishedAt)}</span>
              <span>•</span>
              <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
            </>
          )}
        </div>

        {/* Summary - Highlighted */}
        {article.summary && (
          <div className="mb-8 p-4 bg-muted/50 rounded-lg border-l-4 border-primary">
            <p className="text-lg leading-relaxed text-foreground font-medium">
              {article.summary}
            </p>
          </div>
        )}

        {/* Full Content - Main Text */}
        {article.content ? (
          <article className="prose prose-lg dark:prose-invert max-w-none mb-8">
            <div className="text-base md:text-lg leading-relaxed text-foreground space-y-4">
              {formatContent(article.content)}
            </div>
          </article>
        ) : (
          /* If no content, show summary as main content */
          <article className="prose prose-lg dark:prose-invert max-w-none mb-8">
            <div className="text-base md:text-lg leading-relaxed text-foreground">
              <RichTextRenderer content={article.summary || ''} />
            </div>
          </article>
        )}

        {/* Read Original Button */}
        {article.link && (
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8 border-t border-border">
            <Button
              variant="outline"
              onClick={handleReadOriginal}
              className="gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              {t('article.readOriginal', 'Orijinal Kaynağı Oku')}
            </Button>
            {user && (
              <Button
                variant={isSaved ? "secondary" : "default"}
                onClick={handleToggleSave}
                className="gap-2"
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="h-4 w-4" />
                    {t('article.removeFromSaved', 'Kaydedilenlerden Çıkar')}
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    {t('article.saveArticle', 'Makaleyi Kaydet')}
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default ArticleDetail;