import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { user, authLogout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    authLogout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">PRIME</Link>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/watchlist" className="navbar-link">My List</Link>
            <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-link">Sign In</Link>
            <Link to="/signup" className="signup-btn">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;