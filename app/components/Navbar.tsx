import React from "react";
import Link from "next/link";

function Navbar() {
  return (
    <nav className="bg-gray-800 px-6 py-4 shadow-md">
      <div className="flex gap-8" style={{marginLeft:"800px"}}>
        <Link
          href="/"
          className="text-white font-semibold text-xl hover:text-yellow-200 transition">Home</Link>

        <Link
          href="/aboutus"
          className="text-white font-semibold  text-xl hover:text-yellow-200 transition"
        >
          AboutUs
        </Link>

        <Link
          href="/contactus"
          className="text-white font-semibold text-xl hover:text-yellow-200 transition"
        >
          ContactUs
        </Link>

        <Link
          href="/products"
          className="text-white font-semibold text-xl hover:text-yellow-200 transition"
        >
          Products
        </Link>
        <Link
          href="/recipes"
          className="text-white font-semibold text-xl hover:text-yellow-200 transition"
        >
          Recipes
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

