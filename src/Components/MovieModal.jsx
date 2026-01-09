import { useEffect, useState } from "react";
import { getMovieDetails } from "../utils/ombd";

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movie?.imdbID) return;

    const fetchDetails = async () => {
      setLoading(true);
      const data = await getMovieDetails(movie.imdbID);
      setDetails(data);
      setLoading(false);
    };

    fetchDetails();
  }, [movie]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-900 text-white rounded-lg w-[90%] max-w-3xl relative">
        {/* Close */}
        <button
          className="absolute top-3 right-3 text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        {loading ? (
          <div className="p-10 text-center">Loading...</div>
        ) : (
          <div className="flex flex-col md:flex-row gap-6 p-6">
            {/* Poster */}
            <img
              src={details.Poster}
              alt={details.Title}
              className="w-48 rounded"
            />

            {/* Info */}
            <div>
              <h2 className="text-3xl font-bold mb-2">
                {details.Title}
              </h2>

              <p className="text-sm text-gray-400 mb-2">
                {details.Year} • {details.Runtime} • {details.Genre}
              </p>

              <p className="mb-4 text-sm leading-relaxed">
                {details.Plot}
              </p>

              <p className="text-sm mb-1">
                <strong>Director:</strong> {details.Director}
              </p>

              <p className="text-sm mb-1">
                <strong>Actors:</strong> {details.Actors}
              </p>

              <p className="text-sm mb-4">
                ⭐ IMDb Rating: {details.imdbRating}
              </p>

              <button className="bg-red-600 px-6 py-2 rounded font-semibold">
                ▶ Play
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
