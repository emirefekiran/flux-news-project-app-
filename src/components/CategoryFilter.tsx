import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { 
  Laptop, 
  Briefcase, 
  Trophy, 
  Gamepad2, 
  FlaskConical, 
  GraduationCap, 
  Newspaper,
  LayoutGrid
} from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export type TopicCategory = 'all' | 'technology' | 'business' | 'sports' | 'gaming' | 'science' | 'education' | 'general';

interface CategoryFilterProps {
  selectedCategory: TopicCategory;
  onCategoryChange: (category: TopicCategory) => void;
}

const categories: { value: TopicCategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { value: 'all', icon: LayoutGrid },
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
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-2 pb-2">
        {categories.map(({ value, icon: Icon }) => (
          <button
            key={value}
            onClick={() => onCategoryChange(value)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 shrink-0",
              "border border-border hover:border-primary/50",
              selectedCategory === value 
                ? "bg-primary text-primary-foreground border-primary shadow-md" 
                : "bg-card hover:bg-accent text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{t(`categories.${value}`)}</span>
          </button>
        ))}
      </div>
      <ScrollBar orientation="horizontal" className="invisible" />
    </ScrollArea>
  );
}
