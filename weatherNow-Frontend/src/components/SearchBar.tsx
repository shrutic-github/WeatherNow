import { useState, useEffect, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { searchCities } from "@/data/mockWeatherData";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationClick: () => void;
}

export const SearchBar = ({ onSearch, onLocationClick }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length > 0) {
      const results = searchCities(query);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  const handleSearch = (city: string) => {
    onSearch(city);
    setQuery("");
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      handleSearch(query);
    }
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Search for any city worldwide..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-16 h-16 glass-card-strong text-lg font-medium border-white/10 placeholder:text-muted-foreground focus-visible:ring-primary focus-visible:glow hover:border-white/20 transition-all duration-300 bg-card/50"
            />
          </div>
          <Button
            type="button"
            size="lg"
            onClick={onLocationClick}
            className="h-16 px-6 glass-card-strong border-white/10 hover:glow hover:scale-105 transition-all duration-300"
          >
            <MapPin className="h-6 w-6" />
          </Button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full mt-3 w-full glass-card-premium rounded-2xl border-white/10 overflow-hidden z-50 animate-fade-in-up shadow-2xl">
            {suggestions.map((city, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSearch(city)}
                className="w-full px-6 py-4 text-left hover:bg-card/50 hover:glow-strong transition-all duration-200 flex items-center gap-3 border-b border-white/5 last:border-0"
              >
                <MapPin className="h-5 w-5 text-primary" />
                <span className="font-semibold text-lg">{city}</span>
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};