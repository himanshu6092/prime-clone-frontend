const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';

export async function fetchMovies(endpoint) {
  // If endpoint already has '?', use '&' to append, otherwise use '?'
  const separator = endpoint.includes('?') ? '&' : '?';
  const res = await fetch(`${BASE_URL}${endpoint}${separator}api_key=${API_KEY}&language=en-US`);
  const data = await res.json();
  return data.results || [];
}

export async function fetchTrailer(movieId, type = 'movie') {
  const res = await fetch(`${BASE_URL}/${type}/${movieId}/videos?api_key=${API_KEY}`);
  const data = await res.json();
  const trailer = data.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube');
  return trailer ? trailer.key : null;
}

export async function fetchMovieDetails(movieId, type = 'movie') {
  const res = await fetch(`${BASE_URL}/${type}/${movieId}?api_key=${API_KEY}`);
  return await res.json();
}

export const ROWS = [
  { title: 'Trending Now', endpoint: '/trending/all/week' },
  { title: 'Top Rated Movies', endpoint: '/movie/top_rated' },
  { title: 'Action Movies', endpoint: '/discover/movie?with_genres=28' },
  { title: 'Comedy Movies', endpoint: '/discover/movie?with_genres=35' },
  { title: 'Horror Movies', endpoint: '/discover/movie?with_genres=27' },
  { title: 'Top Rated TV Shows', endpoint: '/tv/top_rated' },
];