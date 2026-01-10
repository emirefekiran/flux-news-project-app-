import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Laptop, 
  Briefcase, 
  Trophy, 
  Gamepad2, 
  FlaskConical, 
  GraduationCap, 
  Newspaper 
} from "lucide-react";

export type TopicCategory = 'all' | 'technology' | 'business' | 'sports' | 'gaming' | 'science' | 'education' | 'general';

interface CategoryFilterProps {
  selectedCategory: TopicCategory;
  onCategoryChange: (category: TopicCategory) => void;
}

const categories: { value: TopicCategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: 'all', icon: Newspaper },
  { value: 'technology', icon: Laptop },
  { value: 'business', icon: Briefcase },
  { value: 'sports', icon: Trophy },
  { value: 'gaming', icon: Gamepad2 },
  { value: 'science', icon: FlaskConical },
  { value: 'education', icon: GraduationCap },
  { value: 'general', icon: Newspaper },
];

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(({ value, icon: Icon }) => (
        <Badge
          key={value}
          variant={selectedCategory === value ? "default" : "outline"}
          className={cn(
            "cursor-pointer transition-all duration-200 flex items-center gap-1.5 px-3 py-1.5 text-sm",
            selectedCategory === value 
              ? "bg-primary text-primary-foreground hover:bg-primary/90" 
              : "hover:bg-accent hover:text-accent-foreground"
          )}
          onClick={() => onCategoryChange(value)}
        >
          <Icon className="h-3.5 w-3.5" />
          {t(`categories.${value}`)}
        </Badge>
      ))}
    </div>
  );
}
