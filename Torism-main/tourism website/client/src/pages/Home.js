import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-pink-100 p-6 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900 mb-4">
        🌍 Welcome to <span className="text-purple-700">Explore South India</span>
      </h1>
      <p className="text-xl text-gray-700">
        Find top tourist destinations and plan your next adventure!
      </p>
    </div>
  );
}
