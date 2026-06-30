import { useState, useEffect } from 'react';
import { fetchTrailer, fetchMovieDetails, IMAGE_BASE } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';
import { addToWatchlist, removeFromWatchlist } from '../api/backend';
import './MovieModal.css';

function MovieModal({ movie, onClose }) {
  const [trailerKey, setTrailerKey] = useState(null);
  const [details, setDetails] = useState(null);
  const { user, watchlist, setWatchlist } = useAuth();

  const type = movie.first_air_date ? 'tv' : 'movie';
  const inWatchlist = watchlist.includes(movie.id);

  useEffect(() => {
    fetchTrailer(movie.id, type).then(setTrailerKey);
    fetchMovieDetails(movie.id, type).then(setDetails);
  }, [movie.id]);

  async function handleWatchlist() {
    if (!user) return;
    if (inWatchlist) {
      await removeFromWatchlist(movie.id);
      setWatchlist(prev => prev.filter(id => id !== movie.id));
    } else {
      await addToWatchlist(movie.id);
      setWatchlist(prev => [...prev, movie.id]);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {trailerKey ? (
          <div className="modal-video">
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1`}
              title="Trailer"
              allowFullScreen
              allow="autoplay"
            />
          </div>
        ) : (
          <img
            className="modal-backdrop-img"
            src={`${IMAGE_BASE}${movie.backdrop_path || movie.poster_path}`}
            alt={movie.title}
          />
        )}

        <div className="modal-info">
          <h2>{movie.title || movie.name}</h2>
          <div className="modal-meta">
            <span className="modal-rating">⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>{movie.release_date?.slice(0, 4) || movie.first_air_date?.slice(0, 4)}</span>
            {details?.runtime && <span>{details.runtime} min</span>}
            {details?.genres?.slice(0, 3).map(g => (
              <span key={g.id} className="modal-genre">{g.name}</span>
            ))}
          </div>
          <p className="modal-overview">{movie.overview}</p>
          {user && (
            <button className="modal-watchlist-btn" onClick={handleWatchlist}>
              {inWatchlist ? '✓ Remove from My List' : '+ Add to My List'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieModal;