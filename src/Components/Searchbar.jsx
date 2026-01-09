import { useState } from "react";

const SearchBar = ({ onSearch, suggestions, onSelectSuggestion }) => {
  const [query, setQuery] = useState("");

  return (
    <div className="relative flex justify-center my-6">
      <div className="w-1/2">
        <input
          type="text"
          placeholder="Search movies..."
          className="w-full p-3 rounded bg-gray-800 text-white outline-none"
          value={query}
          onChange={(e) => {
            const value = e.target.value;
            setQuery(value);
            onSearch(value);
          }}
        />

        {/* 🔥 Auto Suggestions */}
        {query && suggestions.length > 0 && (
          <ul className="absolute w-full bg-gray-900 border border-gray-700 rounded mt-1 max-h-64 overflow-y-auto z-50">
            {suggestions.slice(0, 6).map((movie) => (
              <li
                key={movie.imdbID}
                className="p-3 text-white cursor-pointer hover:bg-gray-700"
                onClick={() => {
                  setQuery(movie.Title);
                  onSelectSuggestion(movie.Title);
                }}
              >
                {movie.Title} ({movie.Year})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
