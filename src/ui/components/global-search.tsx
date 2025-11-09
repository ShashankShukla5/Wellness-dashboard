import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  SearchIcon,
  UserIcon,
  CalendarIcon,
  ShoppingBagIcon,
  PackageIcon,
  FileTextIcon,
  TrendingUpIcon,
  ClockIcon,
  ArrowRightIcon,
  UsersIcon,
  MapPinIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  searchGlobalData,
  getResultsByType,
  type SearchResult,
} from "@/ui/data/global-search-data";

const getTypeIcon = (type: SearchResult["type"]) => {
  switch (type) {
    case "member":
      return UserIcon;
    case "service":
      return CalendarIcon;
    case "product":
      return ShoppingBagIcon;
    case "inventory":
      return PackageIcon;
    case "report":
      return FileTextIcon;
    case "booking":
      return ClockIcon;
    case "staff":
      return UsersIcon;
    case "location":
      return MapPinIcon;
    default:
      return SearchIcon;
  }
};

const getTypeColor = (type: SearchResult["type"]) => {
  switch (type) {
    case "member":
      return "bg-blue-100 text-blue-800";
    case "service":
      return "bg-purple-100 text-purple-800";
    case "product":
      return "bg-green-100 text-green-800";
    case "inventory":
      return "bg-orange-100 text-orange-800";
    case "report":
      return "bg-indigo-100 text-indigo-800";
    case "booking":
      return "bg-pink-100 text-pink-800";
    case "staff":
      return "bg-teal-100 text-teal-800";
    case "location":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

interface GlobalSearchProps {
  className?: string;
  placeholder?: string;
}

export default function GlobalSearch({
  className,
  placeholder = "Search...",
}: GlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter results based on query
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const filtered = searchGlobalData(query, 8);
    setResults(filtered);
    setIsOpen(filtered.length > 0);
    setSelectedIndex(-1);
  }, [query]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, -1));
          break;
        case "Enter":
          e.preventDefault();
          if (selectedIndex >= 0 && results[selectedIndex]) {
            handleResultClick(results[selectedIndex]);
          }
          break;
        case "Escape":
          setIsOpen(false);
          setSelectedIndex(-1);
          inputRef.current?.blur();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  // Handle clicks outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleResultClick = (result: SearchResult) => {
    setQuery("");
    setIsOpen(false);
    setSelectedIndex(-1);
    // Navigation will be handled by the Link component
  };

  const handleInputFocus = () => {
    if (query.trim().length >= 2 && results.length > 0) {
      setIsOpen(true);
    }
  };

  const groupedResults = getResultsByType(results);

  return (
    <div ref={searchRef} className={cn("relative", className)}>
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          className="pl-10 w-72 bg-slate-50/50 border-slate-200/60 focus:bg-white focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition-all duration-200 rounded-xl h-9"
        />
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-slate-200 shadow-xl z-[9999] max-h-96 overflow-y-auto">
          <div className="p-2">
            {Object.entries(groupedResults).map(([type, typeResults]) => (
              <div key={type} className="mb-3 last:mb-0">
                <div className="px-3 py-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {type}s
                </div>
                {typeResults.map((result, index) => {
                  const globalIndex = results.indexOf(result);
                  const Icon = getTypeIcon(result.type);

                  return (
                    <Link
                      key={result.id}
                      to={result.url}
                      onClick={() => handleResultClick(result)}
                      className={cn(
                        "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer",
                        globalIndex === selectedIndex
                          ? "bg-indigo-50 border border-indigo-200"
                          : "hover:bg-slate-50"
                      )}
                    >
                      <div
                        className={cn(
                          "p-1.5 rounded-lg",
                          getTypeColor(result.type)
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-slate-900 truncate">
                          {result.title}
                        </div>
                        <div className="text-sm text-slate-600 truncate">
                          {result.subtitle}
                        </div>
                        {result.metadata && (
                          <div className="text-xs text-slate-500 truncate">
                            {result.metadata}
                          </div>
                        )}
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    </Link>
                  );
                })}
              </div>
            ))}

            {results.length === 0 && query.trim().length >= 2 && (
              <div className="px-3 py-8 text-center text-slate-500">
                <SearchIcon className="w-8 h-8 mx-auto mb-2 text-slate-300" />

                <div className="font-medium">No results found</div>
                <div className="text-sm">
                  Try searching for members, services, or reports
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
