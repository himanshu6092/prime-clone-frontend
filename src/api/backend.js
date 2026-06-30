const BASE = import.meta.env.VITE_BACKEND_URL;

function getHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export async function signup(name, email, password) {
  const res = await fetch(`${BASE}/api/auth/signup`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ name, email, password }),
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function getWatchlist() {
  const res = await fetch(`${BASE}/api/watchlist`, { headers: getHeaders() });
  return res.json();
}

export async function addToWatchlist(movieId) {
  const res = await fetch(`${BASE}/api/watchlist/add`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ movieId }),
  });
  return res.json();
}

export async function removeFromWatchlist(movieId) {
  const res = await fetch(`${BASE}/api/watchlist/remove/${movieId}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  return res.json();
}