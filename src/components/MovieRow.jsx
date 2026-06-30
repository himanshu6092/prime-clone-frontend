import { useState, useEffect } from 'react';
import { fetchMovies } from '../api/tmdb';
import MovieCard from './MovieCard';
import './MovieRow.css';

function MovieRow({ title, endpoint, onMovieClick }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies(endpoint).then(setMovies).catch(console.error);
  }, [endpoint]);

  if (!movies.length) return null;

  return (
    <div className="movie-row">
      <h2>{title}</h2>
      <div className="movie-row-list">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </div>
  );
}

export default MovieRow;