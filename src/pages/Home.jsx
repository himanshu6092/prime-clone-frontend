import { useState, useEffect } from 'react';
import Banner from '../components/Banner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import { ROWS } from '../api/tmdb';
import { useAuth } from '../context/AuthContext';
import { getWatchlist } from '../api/backend';

function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const { user, setWatchlist } = useAuth();

  useEffect(() => {
    if (user) {
      getWatchlist().then(data => {
        if (data.watchlist) setWatchlist(data.watchlist);
      });
    }
  }, [user]);

  return (
    <div style={{ background: '#0f0f0f', minHeight: '100vh' }}>
      <Banner onMovieClick={setSelectedMovie} />
      <div style={{ marginTop: '-80px', position: 'relative', zIndex: 1 }}>
        {ROWS.map(row => (
          <MovieRow
            key={row.title}
            title={row.title}
            endpoint={row.endpoint}
            onMovieClick={setSelectedMovie}
          />
        ))}
      </div>
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

export default Home;