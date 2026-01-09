const Herosection = ({ movie, onPlay }) => {
  if (!movie || movie.Poster === "N/A") return null;

  return (
    <div
      className="relative h-[80vh] w-full"
      style={{
        backgroundImage: `url(${movie.Poster})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* Dark overlay (blur illusion fix) */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end px-12 pb-24 text-white max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">
          {movie.Title}
        </h1>

        <p className="text-sm mb-6 opacity-90">
          Featured movie recommended for you. Explore similar movies and discover more.
        </p>

        <div className="flex gap-4">
          
        {/* 🔥 PLAY BUTTON */}
          <button
            className="bg-white text-black px-6 py-2 rounded font-semibold cursor-pointer"
            onClick={() => onPlay(movie)}
          >
            ▶ Play
          </button>

          {/* 🔥 MORE INFO */}
          <button
            className="bg-gray-700/80 text-white px-6 py-2 rounded cursor-pointer"
            onClick={() => onPlay(movie)}
          >
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Herosection;

