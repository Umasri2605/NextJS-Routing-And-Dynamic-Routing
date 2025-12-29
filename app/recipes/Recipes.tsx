import Link from 'next/link';
import React from 'react';

function Recipes({ recipes }) {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Recipes</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <Link
              href={`/recipes/${recipe.id}`}
              className="block bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <h2 className="text-lg font-semibold">{recipe.name}</h2>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Recipes;
