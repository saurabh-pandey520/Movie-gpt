

import { OMDB_API_KEY, OMDB_BASE_URL } from "./constants";


export const searchMovies = async (query) => {
  if (!query) return [];

  const res = await fetch(
    `${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${query}`
  );

  const data = await res.json();
  return data.Search || [];
};
export const getMovieDetails = async (imdbID) => {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&i=${imdbID}&plot=full`
  );

  const data = await res.json();
  return data;
};

