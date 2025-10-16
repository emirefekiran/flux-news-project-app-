import { Article } from "@/types/article";
import { getRelativeTime } from "@/services/rssService";
import { Card } from "@/components/ui/card";
import { ImageIcon } from "lucide-react";

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
}

export const ArticleCard = ({ article, onClick }: ArticleCardProps) => {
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

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
          <span className="font-medium">{article.source}</span>
          <span>{getRelativeTime(article.publishedAt)}</span>
        </div>
      </div>
    </Card>
  );
};
