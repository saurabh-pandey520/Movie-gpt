import { useEffect, useState } from "react";
import Header from "../Components/Header";
import SearchBar from "../Components/Searchbar";
import MovieRow from "../Components/Movierow";
import Herosection from "../Components/Herosection";
import { searchMovies } from "../utils/ombd";
import { DEFAULT_CATEGORIES } from "../utils/Defaultcategory";
import useDebounce from "../Hooks/Usedebounce";
import MovieModal from "../Components/Moviemodal";
import ShimmerHero from "../Components/ShimmerHero";
import ShimmerRow from "../Components/Shimmerrow";

const Home = () => {
  const [defaultMovies, setDefaultMovies] = useState({});//is used when the state is an object
  const [searchMoviesResult, setSearchMoviesResult] = useState([]);//is used when the state is an array (list)
  const [heroIndex, setHeroIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 500);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
 const [continueWatching, setContinueWatching] = useState([]);
 const [recommendedMovies, setRecommendedMovies] = useState([]);
 

 useEffect(() => {
  console.log("🔁 Recommendation effect fired");

  const fetchRecommendations = async () => {
    if (continueWatching.length === 0) return;

    const preference = getUserPreference(continueWatching);
    console.log("🎯 Preference:", preference);

    if (!preference) return;

    const results = await searchMovies(preference);
    console.log("⭐ RECOMMENDED MOVIES:", results);

    setRecommendedMovies(results);
  };

  fetchRecommendations();
}, [continueWatching]);


const getUserPreference = (movies) => {
  if (!movies || movies.length === 0) return null;

  const keywords = {};

  movies.forEach((movie) => {
    if (!movie?.Title) return;

    movie.Title
      .toLowerCase()
      .split(" ")
      .forEach((word) => {
        if (word.length > 3) {
          keywords[word] = (keywords[word] || 0) + 1;
        }
      });
  });

  const sorted = Object.keys(keywords).sort(
    (a, b) => keywords[b] - keywords[a]
  );

  // fallback
  return sorted[0] || movies[0].Title;
};


  


  // most frequent keyword
  

  const handleMovieSelect = (movie) => {
  setSelectedMovie(movie);

  const stored = JSON.parse(
    localStorage.getItem("continueWatching")
  ) || [];

  // ❌ remove duplicate if exists
  const filtered = stored.filter(
    (m) => m.imdbID !== movie.imdbID
  );

  // ✅ add latest movie at start
  const updated = [movie, ...filtered].slice(0, 5);

  localStorage.setItem(
    "continueWatching",
    JSON.stringify(updated)
  );

  setContinueWatching(updated);
};

 useEffect(() => {
  if (!loading) {
    const stored = JSON.parse(
      localStorage.getItem("continueWatching")
    ) || [];

    setContinueWatching(stored);

    // Optional: last movie auto-open
    if (stored.length > 0) {
      setSelectedMovie(stored[0]);
    }
  }
}, [loading]);

// remove continue watching movie.
const handleRemoveFromContinueWatching = (imdbID) => {
  const updated = continueWatching.filter(
    (movie) => movie.imdbID !== imdbID
  );

  setContinueWatching(updated);

  localStorage.setItem(
    "continueWatching",
    JSON.stringify(updated)
  );
};



  // 🔥 Load default rows on page load
  useEffect(() => {
    loadDefaultMovies();
  }, []);

  useEffect(() => {
  const popularMovies = defaultMovies["Popular Movies"];

  if (
    !popularMovies ||
    popularMovies.length === 0 ||
    debouncedQuery.length > 0
  ) {
    return;
  }

  const interval = setInterval(() => {
    setHeroIndex((prev) => (prev + 1) % popularMovies.length);
  }, 4000);

  return () => clearInterval(interval);
}, [defaultMovies, debouncedQuery]);


  const loadDefaultMovies = async () => {
  setLoading(true);

  const requests = DEFAULT_CATEGORIES.map((category) =>
    searchMovies(category.query).then((movies) => ({
      title: category.title,
      movies,
    }))
  );

  const results = await Promise.all(requests);

  const moviesData = {};
  results.forEach((item) => {
    moviesData[item.title] = item.movies;
  });

  setDefaultMovies(moviesData);
  setLoading(false);
};

  // 🔥 Featured movie for Hero Banner
  const featuredMovie =
    defaultMovies["Popular Movies"] &&
    defaultMovies["Popular Movies"][heroIndex];

  // 🔍 Search handler
  const handleSearch = async (query) => {
  setSearchQuery(query);

  if (!query || query.trim() === "") {
    setSearchMoviesResult([]);
    return;
  }

  const results = await searchMovies(query);
  setSearchMoviesResult(results);
  console.log("Search Query:", searchQuery);
console.log("Search Results:", searchMoviesResult);
};


  return (
    <div className="min-h-screen bg-gray-900 ">
      <Header onSearch={handleSearch} 
      suggestions={searchMoviesResult}
       />
      

      {/* 🔥 HERO SECTION */}
    {loading ? (
      <ShimmerHero />
    ) : (
  !searchQuery &&
  featuredMovie && (
    <Herosection
      movie={featuredMovie}
      onPlay={handleMovieSelect}
    />
  )
)}

    {/* ▶️ CONTINUE WATCHING */}
{continueWatching.length >0 && !loading && !searchQuery &&(
  <MovieRow
    title="Continue Watching"
    movies={continueWatching}   // 👈 array banana zaroori
    onMovieClick={handleMovieSelect}
     onRemove={handleRemoveFromContinueWatching}
    isCompact={true}
  />
)}
{recommendedMovies.length > 0 && !searchQuery && (
  <MovieRow
    title="Recommended For You"
    movies={recommendedMovies}
    onMovieClick={handleMovieSelect}
  />
)}


    {/* 🎬 CONTENT AREA */}
    {loading ? (
      <>
        {DEFAULT_CATEGORIES.map((cat,index) => (
          <ShimmerRow key={`shimmer-${cat.title}-${index}`} />
        ))}
      </>
    ) : searchMoviesResult.length > 0 ? (
      <MovieRow
        title="Search Results"
        movies={searchMoviesResult}
        onMovieClick={handleMovieSelect}
      />
    ) : (
  Object.keys(defaultMovies).map((category) => (
    <MovieRow
     key={`row-${category}`}
      title={category}
      movies={defaultMovies[category]}
      onMovieClick={handleMovieSelect}
    />
  ))
)}
  {selectedMovie && (
  <MovieModal
    movie={selectedMovie}
    onClose={() => {
      setSelectedMovie(null);
      localStorage.removeItem("lastPlayedMovie");
    }}
  />
)}


    </div>
    
  );
};

export default Home;
