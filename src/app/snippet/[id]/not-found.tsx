"use client"; // ✅ make this a client component

import React from "react";
import { useRouter } from "next/navigation";

const SnippetNotFound = () => {
  const router = useRouter();

  const handleGoHome = () => {
    router.push("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4">
      <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-xl shadow-2xl p-8 max-w-md w-full border border-white border-opacity-20">
        <h1 className="text-4xl font-bold mb-4 text-center">
          Snippet Not Found
        </h1>
        <p className="text-lg text-center mb-6">
          The code snippet you're looking for seems to be missing.
        </p>
        <div className="flex justify-center">
          <button
            onClick={handleGoHome} // ✅ handle click
            className="px-6 py-3 bg-white text-purple-600 rounded-lg font-medium hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-md"
          >
            Go Back Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default SnippetNotFound;
