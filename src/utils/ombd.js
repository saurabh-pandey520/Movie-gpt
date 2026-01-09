import { OMDB_BASE_URL } from "./constants";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export const searchMovies = async (query) => {
  if (!query) return [];

  const res = await fetch(
    `${OMDB_BASE_URL}?apikey=${API_KEY}&s=${query}`
  );

  const data = await res.json();
  return data.Search || [];
};

export const getMovieDetails = async (imdbID) => {
  const res = await fetch(
    `${OMDB_BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
  );

  const data = await res.json();
  return data;
};
