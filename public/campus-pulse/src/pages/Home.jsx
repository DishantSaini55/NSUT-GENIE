"use client";
import React from "react";
import {
  FaUtensils,
  FaGraduationCap,
  FaSearch,
  FaLaptop,
  FaBrain,
  FaRobot,
  FaMobileAlt,
  FaLightbulb,
  FaDatabase,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ModernLayout from "../components/Layout/ModernLayout";
import ModernHero from "../components/ModernHero/ModernHero";
import ModernCard from "../components/ModernCard/ModernCard";
import ModernFeatures from "../components/ModernFeatures/ModernFeatures";
import mkcImage from "../assets/mkc.png";

const Home = ({ cartItems, addToCart }) => {
  const navigate = useNavigate();

  const handleCartClick = () => {
    navigate("/checkout");
  };

  // Sample data for features
  const features = [
    {
      icon: <FaBrain />,
      title: "AI-Powered Recommendations",
      description: "Get personalized scholarship suggestions based on your academic profile and interests"
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Ordering",
      description: "Order food from campus canteen and skip the lines with our convenient pickup system"
    },
    {
      icon: <FaLightbulb />,
      title: "Smart Lost & Found",
      description: "Use image recognition to help find and report lost items across campus efficiently"
    },
    {
      icon: <FaRobot />,
      title: "Automated Notifications",
      description: "Receive timely updates about your orders, scholarship applications, and found items"
    },
    {
      icon: <FaDatabase />,
      title: "Secure Student Data",
      description: "Your academic and personal information is protected with industry-standard security"
    },
    {
      icon: <FaLaptop />,
      title: "Cross-Platform Access",
      description: "Access all services from any device with our responsive web application"
    }
  ];

  return (
    <ModernLayout cartItems={cartItems} onCartClick={handleCartClick}>
      {/* Hero Section */}
      <ModernHero 
        title="Your Digital Campus Companion at"
        subtitle="NSUT"
        description="Nsut Genie streamlines campus life with AI-powered tools for scholarship discovery, food ordering, and lost & found services - all in one place."
        image={mkcImage}
      />
      
      {/* Services Section */}
      <section id="services-section" className="py-16 lg:py-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Services</h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
              Everything you need for a seamless campus experience in one platform.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ModernCard
              icon={<FaUtensils />}
              title="Canteen"
              description="Order delicious food from the campus canteen. Skip the lines with easy online ordering and pickup."
              link="/canteen"
              color="orange"
            />
            
            <ModernCard
              icon={<FaGraduationCap />}
              title="Scholarships"
              description="Discover scholarships matching your profile. Get financial aid and track your applications easily."
              link="/scholarship"
              color="purple"
            />
            
            <ModernCard
              icon={<FaSearch />}
              title="Lost & Found"
              description="Report lost items or help others find their belongings. Reconnect with your missing possessions."
              link="/lost-found"
              color="blue"
            />
          </div>
        </div>
        
        {/* Gradient blobs */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500 rounded-full blur-3xl opacity-10"></div>
      </section>
      
      {/* Features Section */}
      <ModernFeatures 
        title="Powerful Features" 
        subtitle="Discover how Nsut Genie makes campus life easier and more efficient"
        features={features}
      />
    </ModernLayout>
  );
};

export default Home;
