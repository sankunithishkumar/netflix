import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar.jsx';
import MovieCard from '../components/MovieCard.jsx';
import MovieCardSkeleton from '../components/MovieCardSkeleton.jsx';
import MovieModal from '../components/MovieModal.jsx';
import { searchMovies, getMovieById } from '../services/api.js';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const fetchMovies = useCallback(async () => {
    if (!searchQuery.trim()) {
      setMovies([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await searchMovies(searchQuery);
      if (data.Response === 'True') {
        setMovies(data.Search || []);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setMovies([]);
      setError('Failed to fetch movies');
      toast.error('Failed to search movies');
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => fetchMovies(), 500);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchMovies]);

  const handleMovieClick = async (movie) => {
    setModalLoading(true);
    setSelectedMovie(movie);
    try {
      const full = await getMovieById(movie.imdbID);
      setSelectedMovie(full);
    } catch {
      toast.error('Could not load movie details');
    } finally {
      setModalLoading(false);
    }
  };

  const showHero = !searchQuery && movies.length === 0 && !loading;

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={fetchMovies}
      />

      <main className="pt-24 px-4 md:px-8 pb-16">
        {showHero && (
          <section className="relative h-[70vh] min-h-[400px] flex items-end pb-16 md:pb-24 rounded-lg overflow-hidden mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/60 to-transparent z-10" />
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "linear-gradient(to right, rgba(20,20,20,0.95) 0%, rgba(20,20,20,0.6) 50%, transparent 100%), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920')"
              }}
            />
            <div className="relative z-20 max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Bebas_Neue'] tracking-wider">
                Unlimited movies, TV shows, and more
              </h1>
              <p className="text-lg text-gray-300 mb-6">
                Search for your favorite movies and discover new ones. Start by typing in the search bar above.
              </p>
            </div>
          </section>
        )}

        {(searchQuery || movies.length > 0 || loading) && (
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-6">
              {searchQuery ? `Results for "${searchQuery}"` : 'Movies'}
            </h2>

            {loading ? (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-[150px] md:w-[180px] flex-shrink-0">
                    <MovieCardSkeleton />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="py-16 text-center">
                <p className="text-gray-400 text-lg">{error}</p>
                <p className="text-gray-500 mt-2 text-sm">Try a different search term</p>
              </div>
            ) : movies.length > 0 ? (
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {movies.map((movie) => (
                  <div key={movie.imdbID} className="w-[150px] md:w-[180px] flex-shrink-0">
                    <MovieCard movie={movie} onClick={handleMovieClick} />
                  </div>
                ))}
              </div>
            ) : searchQuery && !loading ? (
              <div className="py-16 text-center">
                <p className="text-gray-400 text-lg">No movies found</p>
              </div>
            ) : null}
          </section>
        )}
      </main>

      {selectedMovie && (
        <MovieModal
          movie={modalLoading ? { ...selectedMovie, Plot: 'Loading...' } : selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
