import React from 'react';

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-10">
      
      {/* BIG TEXT */}
      <h1 className="text-6xl font-black text-gray-300 mb-4">404</h1>
      
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Oops! Page not found
      </h2>
      
      <p className="text-gray-500 mb-8">
        The page you are looking for doesn't exist.
      </p>

      {/* SIMPLE LINK BACK */}
      <a 
        href="/" 
        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700"
      >
        Go Back Home
      </a>

    </div>
  );
}

export default NotFound;
