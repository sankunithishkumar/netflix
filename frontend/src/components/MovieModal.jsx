import { useEffect } from 'react';

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  const poster = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/1a1a1a/666?text=No+Poster';
  const ratings = movie.Ratings || [];

  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-netflix-dark rounded-lg shadow-2xl border border-white/10 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/5 flex-shrink-0">
            <img
              src={poster}
              alt={movie.Title}
              className="w-full h-auto object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
            />
          </div>
          <div className="p-6 md:p-8 flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{movie.Title}</h2>
            <p className="text-gray-400 mb-4">{movie.Year} • {movie.Type} {movie.Runtime && `• ${movie.Runtime}`}</p>

            {movie.Genre && (
              <p className="text-gray-300 mb-2"><span className="text-gray-500">Genre:</span> {movie.Genre}</p>
            )}
            {movie.Director && (
              <p className="text-gray-300 mb-2"><span className="text-gray-500">Director:</span> {movie.Director}</p>
            )}
            {movie.Actors && (
              <p className="text-gray-300 mb-4"><span className="text-gray-500">Cast:</span> {movie.Actors}</p>
            )}

            {movie.Plot && movie.Plot !== 'N/A' && (
              <p className="text-gray-300 mb-6 leading-relaxed">{movie.Plot}</p>
            )}

            {ratings.length > 0 && (
              <div>
                <h4 className="text-white font-semibold mb-2">Ratings</h4>
                <div className="flex flex-wrap gap-3">
                  {ratings.map((r, i) => (
                    <div key={i} className="px-3 py-1.5 bg-netflix-gray/80 rounded text-sm">
                      <span className="text-netflix-red font-bold">{r.Value}</span>
                      <span className="text-gray-400 ml-2">{r.Source}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
