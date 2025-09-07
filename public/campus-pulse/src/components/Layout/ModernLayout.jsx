"use client";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHome, FaGraduationCap, FaUtensils, FaSearch, FaShoppingCart } from "react-icons/fa";
import Profile from "../../assets/profile.png";

const ModernLayout = ({ children, cartItems = [], onCartClick }) => {
  const location = useLocation();

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Modern Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-black/80 border-b border-white/10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/home" className="text-2xl lg:text-3xl font-bold">
            <span className="bg-gradient-to-r from-cyan-500 to-purple-600 text-transparent bg-clip-text">Nsut</span>{" "}
            <span className="text-white">Genie</span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/home"
              className={`font-medium transition-colors flex items-center gap-1 px-3 py-2 rounded-md ${
                location.pathname === "/home"
                  ? "bg-white/10 text-cyan-400"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <FaHome className="text-sm" />
              <span>Home</span>
            </Link>
            <Link
              to="/canteen"
              className={`font-medium transition-colors flex items-center gap-1 px-3 py-2 rounded-md ${
                location.pathname === "/canteen"
                  ? "bg-white/10 text-orange-400"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <FaUtensils className="text-sm" />
              <span>Canteen</span>
            </Link>
            <Link
              to="/scholarship"
              className={`font-medium transition-colors flex items-center gap-1 px-3 py-2 rounded-md ${
                location.pathname === "/scholarship"
                  ? "bg-white/10 text-purple-400"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <FaGraduationCap className="text-sm" />
              <span>Scholarships</span>
            </Link>
            <Link
              to="/lost-found"
              className={`font-medium transition-colors flex items-center gap-1 px-3 py-2 rounded-md ${
                location.pathname === "/lost-found"
                  ? "bg-white/10 text-blue-400"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <FaSearch className="text-sm" />
              <span>Lost & Found</span>
            </Link>
          </div>

          {/* Right section - Cart & Profile */}
          <div className="flex items-center gap-4">
            {/* Cart icon */}
            <div className="relative cursor-pointer" onClick={onCartClick}>
              <FaShoppingCart className="text-lg text-gray-300 hover:text-white transition-colors" />
              {cartItems && cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItems.length}
                </span>
              )}
            </div>

            {/* profile icon */}
            <div className="flex items-center">
              <img
                src={Profile}
                alt="Profile"
                className="w-8 h-8 rounded-full border border-purple-500/30"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="pt-16">{children}</div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 mt-16">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"></div>
              <div className="mx-4 text-lg font-medium flex items-center">
                <span className="text-gray-400">Made with</span>
                <span className="mx-2 text-yellow-400">❤</span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-blue-300 font-bold">
                  for NSUT
                </span>
              </div>
              <div className="h-px w-8 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full"></div>
            </div>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Nsut Genie. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating gradient blobs */}
      <div className="fixed -top-20 -left-20 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-10 z-0"></div>
      <div className="fixed bottom-0 -right-20 w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-10 z-0"></div>
    </div>
  );
};

export default ModernLayout;
