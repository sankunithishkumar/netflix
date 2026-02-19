import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar({ searchValue, onSearchChange, onSearchSubmit }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setDropdownOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 to-transparent px-4 md:px-8 py-4 flex items-center justify-between transition-all">
      <button
        onClick={() => navigate('/dashboard')}
        className="text-2xl md:text-3xl font-bold text-netflix-red font-['Bebas_Neue'] tracking-wider hover:opacity-90 transition"
      >
        NETFLIX
      </button>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit?.();
        }}
        className="flex-1 max-w-xl mx-4 md:mx-8"
      >
        <div className="relative">
          <input
            type="text"
            placeholder="Search movies..."
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="w-full py-2 px-4 pl-10 rounded bg-netflix-gray/80 text-white placeholder-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-netflix-red focus:border-transparent"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </form>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-3 py-2 rounded bg-netflix-gray/80 hover:bg-netflix-gray text-white transition"
        >
          <div className="w-8 h-8 rounded bg-netflix-red flex items-center justify-center text-sm font-bold">
            {user?.email?.charAt(0).toUpperCase() || '?'}
          </div>
          <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 py-2 bg-netflix-dark rounded-lg shadow-xl border border-white/10 animate-fade-in">
            <div className="px-4 py-2 border-b border-white/10">
              <p className="text-sm text-gray-400 truncate">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 text-left text-white hover:bg-netflix-gray/80 transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
