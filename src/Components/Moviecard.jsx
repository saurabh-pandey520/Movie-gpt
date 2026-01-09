const MovieCard = ({ movie }) => {
  if (!movie?.Poster || movie.Poster === "N/A") return null;

  return (
    <div className="min-w-[160px] hover:scale-110 transition-transform duration-300">
      <img
        src={movie.Poster}
        alt={movie.Title}
        loading="lazy"
        className="rounded-lg"
      />
    </div>
  );
};

export default MovieCard;