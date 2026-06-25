"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import useSWR from "swr";
import { getSearchSuggestions } from "@/lib/dataFetching";

export default function LiveSearchSuggestions() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // CSR - Fetch suggestions as user types
  const { data: suggestions = [] } = useSWR(
    query ? `search-${query}` : null,
    async () => {
      return await getSearchSuggestions(query);
    },
    {
      dedupingInterval: 500,
    }
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const clearSearch = () => {
    setQuery("");
    setIsOpen(false);
  };

  const handleSelect = (suggestion: string) => {
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div className="w-full relative" ref={suggestionsRef}>
      <div className="relative flex items-center">
        <Search className="absolute left-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search products, blog posts..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown - CSR Component */}
      {isOpen && query && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          <div className="max-h-64 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <Link
                key={index}
                href={`/search?q=${encodeURIComponent(suggestion)}`}
                onClick={() => handleSelect(suggestion)}
                className="block px-4 py-2 hover:bg-blue-50 text-gray-700 border-b last:border-b-0 transition"
              >
                <span className="flex items-center space-x-2">
                  <Search size={16} className="text-gray-400" />
                  <span>{suggestion}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {isOpen && query && suggestions.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg p-4 text-center text-gray-500">
          No suggestions found
        </div>
      )}
    </div>
  );
}
