import React from 'react';
function RecipeDetails({ recipe }) {
  const fullStars = Math.floor(recipe.rating);
  const halfStar = recipe.rating % 1 >= 0.5;

  return (
    <div className="bg-gray-100 min-h-screen p-6 flex justify-center">
      <div className="bg-white rounded-2xl shadow-lg max-w-5xl w-full overflow-hidden flex flex-col md:flex-row">
        
        <div className="md:w-1/2 h-80 md:h-auto">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 md:w-1/2 flex flex-col">
          <h1 className="text-3xl font-bold mb-4">{recipe.name}</h1>
          
          <p className="text-black-600 mb-2">
            <b>Cuisine:</b> {recipe.cuisine}
          </p>

          <p className="flex items-center mb-4">
            <b className="mr-2">Rating:</b>
            <span className="text-yellow-500 text-lg">
              {'⭐'.repeat(fullStars)}
              {halfStar ? '✩' : ''}
            </span>
            <span className="text-gray-500 ml-2">({recipe.reviewCount} reviews)</span>
          </p>

          <div className="flex space-x-6 mb-4 text-black-600">
            <p><b>Servings:</b> {recipe.servings}</p>
            <p><b>Prep:</b> {recipe.prepTimeMinutes} mins</p>
            <p><b>Cook:</b> {recipe.cookTimeMinutes} mins</p>
          </div>

          <h2 className="text-2xl font-semibold mb-2 mt-2">Ingredients</h2>
          <ul className="list-disc list-inside mb-4 text-gray-700">
            {recipe.ingredients.map((ing, index) => (
              <li key={index}>{ing}</li>
            ))}
          </ul>

          <h2 className="text-2xl font-semibold mb-2 mt-2">Instructions</h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-1">
            {recipe.instructions.map((ins, index) => (
              <li key={index}>{ins}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
