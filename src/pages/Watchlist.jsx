import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getWatchlist, removeFromWatchlist } from '../api/backend';
import { fetchMovieDetails, IMAGE_BASE } from '../api/tmdb';
import { useNavigate } from 'react-router-dom';
import './Watchlist.css';

function Watchlist() {
  const { user, watchlist, setWatchlist } = useAuth();
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    getWatchlist().then(async data => {
      if (data.watchlist) {
        setWatchlist(data.watchlist);
        const details = await Promise.all(
          data.watchlist.map(id => fetchMovieDetails(id, 'movie').catch(() => null))
        );
        setMovies(details.filter(Boolean));
      }
    });
  }, [user]);

  async function handleRemove(movieId) {
    await removeFromWatchlist(movieId);
    setWatchlist(prev => prev.filter(id => id !== movieId));
    setMovies(prev => prev.filter(m => m.id !== movieId));
  }

  return (
    <div className="watchlist-page">
      <h1>My List</h1>
      {movies.length === 0 ? (
        <p className="watchlist-empty">Your list is empty. Browse and add movies!</p>
      ) : (
        <div className="watchlist-grid">
          {movies.map(movie => movie && (
            <div key={movie.id} className="watchlist-card">
              <img src={`${IMAGE_BASE}${movie.poster_path}`} alt={movie.title} />
              <div className="watchlist-card-info">
                <p>{movie.title}</p>
                <button onClick={() => handleRemove(movie.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;