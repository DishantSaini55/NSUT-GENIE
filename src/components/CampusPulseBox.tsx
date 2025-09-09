<<<<<<< HEAD
=======
import React from 'react';
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
import { motion } from 'framer-motion';
import { ArrowRight, FastForward } from 'lucide-react';

// Consistent styling classes to match the main website
const classes = {
  section: "py-16 lg:py-24 bg-black relative overflow-hidden",
  container: "px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl",
  heading: "tracking-tighter text-white font-sans text-4xl sm:text-5xl md:text-6xl",
  subHeading: "block font-serif text-5xl italic sm:text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600",
  description: "font-sans text-lg font-normal leading-8 text-gray-400 max-w-md mx-auto lg:mx-0",
  card: "relative overflow-hidden rounded-2xl border border-white/10 shadow-lg backdrop-blur-xl bg-white/5 group hover:shadow-2xl transition-all duration-300",
  glow: "absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-purple-600/20 blur-2xl opacity-20 group-hover:opacity-40 transition duration-500",
  content: "p-6 sm:p-8 relative z-10"
};

interface CampusPulseBoxProps {}

const CampusPulseBox: React.FC<CampusPulseBoxProps> = () => {
  
  const redirectToCampusPulse = () => {
    // Open CampusPulse directly without redirection delay
    window.location.href = '/campus-pulse/index.html';
  };

  const features = [
    {
      title: "Food Ordering",
      description: "Order food from campus canteens with real-time tracking",
      image: "/campus-pulse/assets/1-DaliWwtK.png"
    },
    {
      title: "Lost & Found",
      description: "Report and find lost items across campus",
      image: "/campus-pulse/assets/4-toe-Uni1.png"
    },
    {
      title: "Scholarships",
      description: "Browse and apply for available scholarships",
      image: "/campus-pulse/assets/2-B65tPBiO.png"
    }
  ];

  return (
    <section className={classes.section}>
      {/* Floating gradient blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 -right-20 w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-500 rounded-full blur-3xl opacity-15"></div>
      
      <div className={classes.container}>
        {/* Heading */}
        <div className="grid grid-cols-1 text-center gap-y-8 lg:text-left lg:grid-cols-6 mb-12">
          <div className="lg:col-span-4">
            <h2 className={classes.heading}>
              Campus{" "}
              <span className={classes.subHeading}>Pulse</span>
            </h2>
          </div>
          <div className="lg:col-span-2">
            <p className={classes.description}>
              Your complete campus companion with modern services for food ordering, 
              lost & found, scholarships, and more.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={redirectToCampusPulse}
              className="mt-6 px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 flex items-center space-x-3 shadow-lg shadow-orange-500/30"
            >
              <FastForward className="w-5 h-5" />
              <span>OPEN NOW</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid max-w-md grid-cols-1 gap-8 mx-auto mt-14 lg:grid-cols-3 lg:mt-16 lg:max-w-none">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={classes.card}
              onClick={redirectToCampusPulse}
            >
              <div className={classes.glow}></div>
              
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="object-cover w-full h-full absolute inset-0 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              </div>
              
              <div className={classes.content}>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
                
                <div className="mt-4 flex items-center text-orange-500 group-hover:text-orange-400">
                  <span className="font-medium">Access now</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampusPulseBox;
