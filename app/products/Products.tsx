import React from "react";

function Products({ products }) {
  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 p-4 flex flex-col items-center"
          >
            <img
              src={prod.image}
              alt={prod.title}
              className="w-32 h-32 object-contain mb-4"
            />

            <h2 className="font-semibold text-center text-lg mb-2">
              {prod.title.length > 25
                ? prod.title.slice(0, 25) + "..."
                : prod.title}
            </h2>

            <p className="text-gray-600 text-sm mb-2">
              <b>Category:</b> {prod.category}
            </p>

            <p className="text-gray-800 font-bold text-lg mb-2">
              Price ₹{prod.price}
            </p>

            <button className="mt-auto bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

