import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-netflix-black flex flex-col items-center justify-center px-4">
      <h1 className="text-9xl font-bold text-netflix-red font-['Bebas_Neue']">404</h1>
      <p className="text-xl text-gray-400 mt-4">Page not found</p>
      <p className="text-gray-500 mt-2 text-center max-w-md">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/dashboard"
        className="mt-8 px-8 py-3 bg-netflix-red hover:bg-red-600 text-white font-semibold rounded transition"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
