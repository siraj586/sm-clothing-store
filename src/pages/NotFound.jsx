import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center px-4">
    <div className="text-center">
      <p className="text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">404</p>
      <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">Page not found</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  </section>
);

export default NotFound;
