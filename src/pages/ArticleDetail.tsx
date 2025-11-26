import { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { Article } from "@/types/article";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, ImageIcon, Share2 } from "lucide-react";
import { getRelativeTime } from "@/services/rssService";
import { toast } from "sonner";

const ArticleDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams();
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

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: article.title,
      text: article.summary,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success("Haber paylaşıldı!");
      } else {
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Link kopyalandı!");
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Link kopyalandı!");
      }
    }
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
          <div className="flex items-center gap-3">
            <img src="/flux-logo.png" alt="Flux Logo" className="h-8 w-8" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Flux
            </h1>
          </div>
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

        {/* Metadata & Share */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="font-semibold text-primary">{article.source}</span>
            <span>•</span>
            <span>{getRelativeTime(article.publishedAt)}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="gap-2"
          >
            <Share2 className="h-4 w-4" />
            Paylaş
          </Button>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
          {article.title}
        </h1>

        {/* Summary */}
        <div className="prose prose-lg max-w-none mb-6">
          <p className="text-xl leading-relaxed text-foreground font-medium">
            {article.summary}
          </p>
        </div>

        {/* Full Content */}
        {article.content && (
          <div className="prose prose-lg max-w-none mb-8">
            <div className="text-base leading-relaxed text-foreground whitespace-pre-line">
              {article.content}
            </div>
          </div>
        )}

        {/* Read Original Button - Less prominent */}
        {article.link && (
          <div className="flex justify-center pt-8 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReadOriginal}
              className="gap-2 text-muted-foreground"
            >
              <ExternalLink className="h-3 w-3" />
              Original Source
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default ArticleDetail;
