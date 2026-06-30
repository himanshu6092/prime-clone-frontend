import { IMAGE_BASE } from '../api/tmdb';
import './MovieCard.css';

function MovieCard({ movie, onClick }) {
  if (!movie.poster_path) return null;

  return (
    <div className="movie-card" onClick={() => onClick(movie)}>
      <img src={`${IMAGE_BASE}${movie.poster_path}`} alt={movie.title || movie.name} />
      <div className="movie-card-overlay">
        <p>{movie.title || movie.name}</p>
        <span>⭐ {movie.vote_average?.toFixed(1)}</span>
      </div>
    </div>
  );
}

export default MovieCard;