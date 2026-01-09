import MovieCard from "./Moviecard";
const MovieRow = ({
  title,
  movies,
  onMovieClick,
  onRemove,
  isCompact = false,
}) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className={`px-6 ${isCompact ? "mb-4" : "mb-8"}`}>
      <h2
        className={`text-white font-semibold ${
          isCompact ? "text-lg mb-2" : "text-xl mb-4"
        }`}
      >
        {title}
      </h2>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {movies.map((movie, index) => (
          <div
            key={`${movie.imdbID}-${index}`}
            className="relative"
          >
            {/* ❌ REMOVE BUTTON (only if handler exists) */}
            {onRemove && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(movie.imdbID);
                }}
                className="absolute top-1 right-1 z-10 
                bg-black/70 text-white rounded-full 
                w-6 h-6 flex items-center justify-center
                hover:bg-red-600"
              >
                ✕
              </button>
            )}

            <div
              onClick={() => onMovieClick(movie)}
              className={isCompact ? "scale-90 origin-left" : ""}
            >
              <MovieCard movie={movie} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
