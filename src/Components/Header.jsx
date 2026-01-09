import { useState, useEffect } from "react";
import { FaSearch, FaBell, FaMoon, FaSun } from "react-icons/fa";
import { logout } from "../utils/Auth";
import { useNavigate } from "react-router-dom";

const Header = ({ onSearch, suggestions }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  // 🌗 Dark mode persist
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      !darkMode ? "dark" : "light"
    );
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md px-6 py-3 flex items-center justify-between">
      {/* LOGO */}
      <h1 className="text-red-600 font-bold text-2xl">
        MovieGPT
      </h1>

      {/* RIGHT ACTIONS */}
      <div className="flex items-center gap-5 text-white relative">
        {/* 🔍 SEARCH */}
        <div className="relative">
          <FaSearch
            className="cursor-pointer"
            onClick={() => setShowSearch(true)}
          />

          {showSearch && (
            <div className="absolute right-0 top-8 w-72">
              <input
                autoFocus
                value={query}
                placeholder="Search movies..."
                className="w-full bg-black border border-gray-600 
                px-3 py-2 rounded text-sm outline-none"
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setShowSearch(false);
                    setQuery("");
                    onSearch("");
                  }
                }}
              />

              {/* 🔽 AUTOSUGGEST DROPDOWN */}
              {query && suggestions?.length > 0 && (
                <ul className="bg-black border border-gray-700 mt-1 rounded max-h-60 overflow-y-auto">
                  {suggestions.slice(0, 6).map((movie) => (
                    <li
                      key={movie.imdbID}
                      className="px-3 py-2 text-sm hover:bg-gray-700 cursor-pointer"
                      onClick={() => {
                        setQuery(movie.Title);
                        onSearch(movie.Title);
                        setShowSearch(false);
                      }}
                    >
                      {movie.Title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* 🌗 DARK MODE */}
        <button onClick={toggleDarkMode}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        {/* 🔔 NOTIFICATION */}
        <div className="relative cursor-pointer">
          <FaBell />
          <span className="absolute -top-1 -right-1 bg-red-600 h-2 w-2 rounded-full"></span>
        </div>

        {/* 👤 PROFILE */}
        <div className="relative">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-8 h-8 rounded cursor-pointer"
            onClick={() => setShowProfile(!showProfile)}
          />

          {showProfile && (
            <div className="absolute right-0 mt-2 w-40 bg-black border border-gray-700 rounded text-sm">
              <p className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                Continue Watching
              </p>
              <p className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
                My List
              </p>
            <p
  className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
  onClick={() => {
    logout();              // 🧹 clear user session
    setShowProfile(false); // close dropdown
    navigate("/login");    // redirect to login
  }}
>
  Logout
</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
