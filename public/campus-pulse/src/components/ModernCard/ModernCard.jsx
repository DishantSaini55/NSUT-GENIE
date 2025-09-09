"use client";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ModernCard = ({ icon, title, description, link, color = "cyan" }) => {
  const gradientColors = {
    cyan: "from-cyan-500 to-blue-600",
    purple: "from-purple-500 to-indigo-600", 
    orange: "from-orange-500 to-red-600",
    blue: "from-blue-500 to-indigo-600"
  };
  
  const gradientClass = gradientColors[color] || gradientColors.cyan;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl border border-white/10 backdrop-blur-sm bg-white/5 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
    >
      {/* Gradient glow */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradientClass} blur-2xl opacity-20 group-hover:opacity-30 transition duration-500`}></div>
      
      {/* Content container */}
      <div className="relative p-8 z-10">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${gradientClass} text-white text-xl mb-6`}>
          {icon}
        </div>
        
        {/* Title */}
        <h3 className="text-white text-xl font-medium mb-3">{title}</h3>
        
        {/* Description */}
        <p className="text-gray-400 mb-6">{description}</p>
        
        {/* Link */}
        <Link 
          to={link} 
          className={`inline-flex items-center text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r ${gradientClass} hover:opacity-80 transition-opacity`}
        >
          Explore 
          <svg 
            className="ml-2 w-4 h-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M17 8l4 4m0 0l-4 4m4-4H3" 
            />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
};

export default ModernCard;
