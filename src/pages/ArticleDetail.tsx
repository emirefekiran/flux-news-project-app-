import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Article } from "@/types/article";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, ImageIcon } from "lucide-react";
import { getRelativeTime } from "@/services/rssService";

const ArticleDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container max-w-4xl mx-auto px-4 h-14 flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="font-semibold text-lg">Article</h1>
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
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <ImageIcon className="w-16 h-16 text-muted-foreground" />
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-6">
          <span className="font-semibold text-primary">{article.source}</span>
          <span>•</span>
          <span>{getRelativeTime(article.publishedAt)}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
          {article.title}
        </h1>

        {/* Summary */}
        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-lg leading-relaxed text-foreground">
            {article.summary}
          </p>
        </div>

        {/* Read Original Button */}
        <div className="flex justify-center pt-8 border-t border-border">
          <Button
            size="lg"
            onClick={handleReadOriginal}
            className="gap-2"
          >
            Read Original Article
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </main>
    </div>
  );
};

export default ArticleDetail;
