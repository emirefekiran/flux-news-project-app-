import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isExpanded: boolean;
  onToggle: () => void;
}

export const SearchBar = ({ onSearch, isExpanded, onToggle }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleChange = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <div className="flex items-center gap-2">
      {isExpanded ? (
        <div className="flex items-center gap-2 flex-1 animate-fade-in">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/70" />
            <Input
              type="text"
              placeholder="Haber ara..."
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              className="pl-10 pr-10 bg-card/50 backdrop-blur-sm border-primary/20 focus:border-primary/50 transition-colors"
              autoFocus
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 hover:bg-primary/10 transition-colors"
                onClick={handleClear}
              >
                <X className="h-4 w-4 text-primary" />
              </Button>
            )}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="hover:bg-primary/10 transition-colors"
            onClick={onToggle}
          >
            <X className="h-5 w-5 text-primary" />
          </Button>
        </div>
      ) : (
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-primary/10 hover:scale-110 transition-all duration-200 rounded-full"
          onClick={onToggle}
        >
          <Search className="h-5 w-5 text-primary" />
        </Button>
      )}
    </div>
  );
};
