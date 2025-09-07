"use client";
import React from "react";
import { motion } from "framer-motion";

const ModernFeatures = ({ features, title, subtitle }) => {
  return (
    <section className="py-16 lg:py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xl mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Gradient blobs */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-64 h-64 bg-cyan-500 rounded-full blur-3xl opacity-10"></div>
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-10"></div>
    </section>
  );
};

export default ModernFeatures;
