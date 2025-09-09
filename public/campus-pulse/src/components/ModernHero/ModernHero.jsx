"use client";
import React from "react";
import { motion } from "framer-motion";

const ModernHero = ({ title, subtitle, description, image }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };
  return (
    <section className="py-16 lg:py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="tracking-tight text-white font-sans text-4xl sm:text-5xl md:text-6xl leading-tight">
                {title}{" "}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600">
                  {subtitle}
                </span>
              </h1>
              <p className="mt-6 text-gray-400 text-lg max-w-xl">
                {description}
              </p>
            </motion.div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                onClick={() => scrollToSection('services-section')}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all cursor-pointer"
              >
                Learn more
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                onClick={() => scrollToSection('testimonials-section')}
                className="px-6 py-3 rounded-lg bg-white/10 text-white font-medium border border-white/20 hover:bg-white/20 transition-all cursor-pointer"
              >
                View gallery
              </motion.button>
            </div>
          </div>

          {/* Right column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={image}
                alt="Hero"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent rounded-xl"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full blur-3xl opacity-10 z-0"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-600 rounded-full blur-3xl opacity-10 z-0"></div>
    </section>
  );
};

export default ModernHero;
