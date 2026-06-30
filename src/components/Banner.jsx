import { useState, useEffect } from 'react';
import { fetchMovies, BACKDROP_BASE } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';
import { addToWatchlist, removeFromWatchlist } from '../api/backend';
import './Banner.css';

function Banner({ onMovieClick }) {
  const [movie, setMovie] = useState(null);
  const { user, watchlist, setWatchlist } = useAuth();

  useEffect(() => {
    fetchMovies('/trending/all/week').then(results => {
      const random = results[Math.floor(Math.random() * 10)];
      setMovie(random);
    });
  }, []);

  if (!movie) return <div className="banner-skeleton" />;

  const inWatchlist = watchlist.includes(movie.id);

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
    <div
      className="banner"
      style={{ backgroundImage: `url(${BACKDROP_BASE}${movie.backdrop_path})` }}
    >
      <div className="banner-overlay" />
      <div className="banner-content">
        <h1>{movie.title || movie.name}</h1>
        <p>{movie.overview?.slice(0, 150)}...</p>
        <div className="banner-buttons">
          <button className="btn-play" onClick={() => onMovieClick(movie)}>▶ Watch Now</button>
          {user && (
            <button className="btn-list" onClick={handleWatchlist}>
              {inWatchlist ? '✓ In My List' : '+ My List'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Banner;