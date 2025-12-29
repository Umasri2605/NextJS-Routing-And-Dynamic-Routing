import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-gray-500 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Products & Recipes Hub
        </h1>
        <p className="text-lg mb-6">
          Discover quality products and delicious recipes powered by APIs
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/products"
            className="bg-white text-gray-800 px-6 py-2 rounded font-semibold hover:bg-gray-200 transition"
          >
            View Products
          </Link>

          <Link
            href="/recipes"
            className="border border-white px-6 py-2 rounded font-semibold hover:bg-white hover:text-gray-800 transition"
          >
            Explore Recipes
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold mb-2">🛒 Products API</h3>
          <p className="text-gray-600">
            Browse a wide range of products fetched dynamically using APIs.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold mb-2">🍲 Recipes API</h3>
          <p className="text-gray-600">
            Discover recipes with ingredients and instructions in real time.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold mb-2">⚡ Fast & Responsive</h3>
          <p className="text-gray-600">
            Built using Next.js and Tailwind CSS for optimal performance.
          </p>
        </div>

      </div>

      <div className="bg-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Start Exploring Today
        </h2>
        <p className="text-gray-600 mb-6">
          Check out our products and recipes curated just for you.
        </p>

        <Link
          href="/aboutus"
          className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
        >
          Learn More About Us
        </Link>
      </div>

    </div>
  );
}
