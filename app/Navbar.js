"use client";
import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-rose-100 via-beige-100 to-orange-50 text-gray-800 shadow-md py-4">
      <ul className="flex justify-around items-center">
        <Link
          className="text-lg font-semibold hover:text-rose-500 transition-all duration-300 hover:scale-110"
          href="/"
        >
          Home
        </Link>
        <Link
          className="text-lg font-semibold hover:text-rose-500 transition-all duration-300 hover:scale-110"
          href="/about"
        >
          About
        </Link>
        <Link
          className="text-lg font-semibold hover:text-rose-500 transition-all duration-300 hover:scale-110"
          href="/projects"
        >
          Projects
        </Link>
        <Link
          className="text-lg font-semibold hover:text-rose-500 transition-all duration-300 hover:scale-110"
          href="/contact"
        >
          Contact
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
