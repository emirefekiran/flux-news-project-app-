import { Article, generateSlug } from "@/types/article";
import { getRelativeTime } from "@/services/rssService";
import { Card } from "@/components/ui/card";
import { ImageIcon, Heart, Share2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
}

export const ArticleCard = ({ article, onClick }: ArticleCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    const likes = JSON.parse(localStorage.getItem('article_likes') || '{}');
    if (likes[article.id]) {
      setIsLiked(likes[article.id].liked);
      setLikeCount(likes[article.id].count || 0);
    }
  }, [article.id]);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const likes = JSON.parse(localStorage.getItem('article_likes') || '{}');
    const newLiked = !isLiked;
    const newCount = newLiked ? likeCount + 1 : Math.max(0, likeCount - 1);
    
    likes[article.id] = { liked: newLiked, count: newCount };
    localStorage.setItem('article_likes', JSON.stringify(likes));
    
    setIsLiked(newLiked);
    setLikeCount(newCount);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const slug = generateSlug(article.title, article.id);
    const shareUrl = `${window.location.origin}/article/${slug}`;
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
    <Card 
      className="overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg card-shadow animate-fade-in"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative w-full h-48 bg-muted overflow-hidden">
        {article.image ? (
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <ImageIcon className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-bold text-lg leading-tight line-clamp-2 text-card-foreground">
          {article.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {article.summary}
        </p>

        {/* Short Summary */}
        {article.shortSummary && (
          <div className="p-2 bg-muted/50 rounded-md border border-border/50">
            <p className="text-xs text-muted-foreground/90 italic leading-relaxed">
              💡 {article.shortSummary}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
          <span className="font-medium">{article.source}</span>
          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className="flex items-center gap-1 transition-colors hover:text-primary"
              aria-label={isLiked ? "Unlike" : "Like"}
            >
              <Heart 
                className={`w-4 h-4 transition-all ${isLiked ? 'fill-primary text-primary' : ''}`}
              />
              {likeCount > 0 && <span>{likeCount}</span>}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-1 transition-colors hover:text-primary"
              aria-label="Paylaş"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <span>{getRelativeTime(article.publishedAt)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
