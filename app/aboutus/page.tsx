import React from "react";

function Page() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      
      <div className="bg-white shadow-lg rounded-lg max-w-4xl w-full p-8 border">
        
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          About Us
        </h1>

        <p className="text-center text-gray-600 mb-8">
          We are a modern Products & Recipes platform built using powerful APIs
          to deliver real-time data with a clean and user-friendly experience.
        </p>
          <div className="mb-6">
          <h3 className="font-semibold text-xl text-gray-700 mb-2">
            🎯 Our Mission
          </h3>
          <p className="text-gray-600">
            Our mission is to help users discover high-quality products and
            delicious recipes in one place. We focus on simplicity, performance,
            and real-time API integration.
          </p>
        </div>
          <div className="mb-6">
          <h3 className="font-semibold text-xl text-gray-700 mb-2">
            🛒 What We Offer
          </h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Product listings fetched dynamically from APIs</li>
            <li>Recipe discovery with ingredients and instructions</li>
            
          </ul>
        </div>
          <div className="text-center mt-8">
          <p className="text-gray-700 font-medium">
            Thank you for exploring our Products & Recipes platform!
          </p>
        </div>

      </div>
    </div>
  );
}

export default Page;

