import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ModernLayout from "../components/Layout/ModernLayout";
import { sendContactEmail } from "../utils/emailjs";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCamera,
  FaTag,
  FaArrowRight,
  FaArrowLeft,
  FaPlus,
  FaFilter,
  FaUser,
  FaClock,
  FaTimes,
  FaEnvelope,
  FaPhone,
  FaComment,
  FaCheckCircle,
  FaInfoCircle,
  FaWhatsapp,
  FaHeadset,
  FaBuilding,
} from "react-icons/fa";

// Import the images
import calcImg from "../assets/calc.jpg";
import bottleImg from "../assets/bottle.jpg";
import umbrellaImg from "../assets/umm.jpg";
import idImg from "../assets/ID.jpg";

// Sample lost and found items with the actual images
const lostFoundItems = [
  {
    id: 1,
    type: "lost",
    title: "Blue Water Bottle",
    description:
      "Lost my blue Hydro Flask water bottle near the library on Monday afternoon.",
    location: "Main Library",
    date: "2025-04-02",
    image: bottleImg,
    category: "Personal Item",
    contact: "contact@example.com",
    status: "open",
    postedBy: "tanishyadav06012005",
    phone: "+91 9876543210",
    reward: "₹200",
    identifyingFeatures: "Blue Hydro Flask with a sticker of a mountain on it",
  },
  {
    id: 2,
    type: "found",
    title: "Calculator (TI-84)",
    description: "Found a TI-84 calculator in Room 204 after the math class.",
    location: "Science Building, Room 204",
    date: "2025-04-03",
    image: calcImg,
    category: "Electronics",
    contact: "finder@example.com",
    status: "open",
    postedBy: "helpfulstudent",
    phone: "+91 8765432109",
    identifyingFeatures:
      "Black TI-84 Plus calculator with a small scratch on the screen",
  },
  {
    id: 3,
    type: "lost",
    title: "Student ID Card",
    description:
      "Lost my student ID card somewhere in the cafeteria during lunch.",
    location: "Main Cafeteria",
    date: "2025-04-04",
    image: idImg,
    category: "ID/Documents",
    contact: "student@example.com",
    status: "open",
    postedBy: "mathstudent123",
    phone: "+91 7654321098",
    reward: "₹100",
    identifyingFeatures: "Blue student ID with name 'Alex Johnson'",
  },
  {
    id: 4,
    type: "found",
    title: "Black Umbrella",
    description:
      "Found a black umbrella at the bus stop outside the student center.",
    location: "Bus Stop near Student Center",
    date: "2025-04-01",
    image: umbrellaImg,
    category: "Personal Item",
    contact: "finderemail@example.com",
    status: "open",
    postedBy: "campushelper",
    phone: "+91 6543210987",
    identifyingFeatures: "Black automatic umbrella with wooden handle",
  },
];

const LostFoundModern = ({ cartItems = [] }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState("lost");
  const currentDateTime = "2025-04-06 02:26:14";
  const currentUser = "tanishyadav06012005";

  // Contact modal states
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [contactMessage, setContactMessage] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  // Show contact details modal
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  // Form state
  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    location: "",
    date: new Date().toISOString().split("T")[0],
    category: "",
    contact: "",
    image: null,
  });

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewItem((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Filter items based on active tab and search query
  const getFilteredItems = () => {
    let filteredItems = lostFoundItems;

    // Filter by type (lost/found)
    if (activeTab === "lost") {
      filteredItems = filteredItems.filter((item) => item.type === "lost");
    } else if (activeTab === "found") {
      filteredItems = filteredItems.filter((item) => item.type === "found");
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      filteredItems = filteredItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    return filteredItems;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    alert(`Your ${formType} item has been reported successfully!`);
    setShowForm(false);
    // Reset form
    setNewItem({
      title: "",
      description: "",
      location: "",
      date: new Date().toISOString().split("T")[0],
      category: "",
      contact: "",
      image: null,
    });
  };

  // Open contact modal
  const openContactModal = (item) => {
    setSelectedItem(item);
    setShowContactModal(true);
    setMessageSent(false);
    setContactMessage("");
  };

  // Close contact modal
  const closeContactModal = () => {
    setShowContactModal(false);
    setSelectedItem(null);
  };

  // Handle contact message submission with EmailJS
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!nameInput.trim() || !emailInput.trim() || !messageInput.trim()) {
      setSubmitMessage("⚠️ Please fill in all required fields (Name, Email, and Message).");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.trim())) {
      setSubmitMessage("⚠️ Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("📤 Sending your message...");

    try {
      const formData = {
        name: nameInput.trim(),
        email: emailInput.trim(),
        phone: phoneInput.trim(),
        message: messageInput.trim()
      };

      console.log('📧 Submitting contact form:', formData);
      
      const result = await sendContactEmail(formData);

      if (result.success) {
        // Immediately reset form on success
        setNameInput("");
        setEmailInput("");
        setPhoneInput("");
        setMessageInput("");
        
        // Show success message
        setSubmitMessage("✅ Message sent successfully! We'll get back to you soon.");
        
        // Clear success message after 5 seconds but keep form empty
        setTimeout(() => {
          setSubmitMessage("");
        }, 5000);
        
      } else {
        setSubmitMessage(result.message);
        // Clear error message after 5 seconds
        setTimeout(() => {
          setSubmitMessage("");
        }, 5000);
      }
    } catch (error) {
      console.error('❌ Contact form error:', error);
      setSubmitMessage("❌ An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <ModernLayout cartItems={cartItems} onCartClick={() => navigate("/checkout")}>
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mb-10 p-8 md:p-12 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-cyan-900/20"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                Lost & Found
              </span>{" "}
              <span className="text-white">Center</span>
            </h1>
            <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-6"></div>
            <p className="text-gray-300 text-lg max-w-2xl">
              Report lost items or help others find their belongings. Our platform connects people who have lost items with those who found them.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar with actions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative p-6 md:p-8 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm h-full">
              {/* Subtle gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-cyan-900/10 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">
                    Find or Report
                  </h2>
                  <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <FaSearch className="text-blue-400 text-sm" />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="relative p-5 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                    {/* Subtle gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-600/10"></div>
                    
                    <div className="relative z-10">
                      <h3 className="text-base font-semibold text-white mb-3 flex items-center">
                        <FaPlus className="text-cyan-400 mr-2" /> Report an Item
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">
                        Lost something or found someone else's belongings? Report it here.
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => {
                            setFormType("lost");
                            setShowForm(true);
                          }}
                          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2 px-4 rounded-lg text-sm font-medium shadow-sm hover:shadow transition-all duration-200"
                        >
                          I Lost Something
                        </button>
                        <button
                          onClick={() => {
                            setFormType("found");
                            setShowForm(true);
                          }}
                          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 px-4 rounded-lg text-sm font-medium shadow-sm hover:shadow transition-all duration-200"
                        >
                          I Found Something
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white mb-3 flex items-center">
                      <FaFilter className="text-cyan-400 mr-2" /> Filter Items
                    </h3>
                    <div className="flex bg-white/5 rounded-lg p-1 mb-5 border border-white/10">
                      <button
                        className={`flex-1 px-3 py-1.5 text-sm rounded-lg font-medium transition-all duration-200 ${
                          activeTab === "all"
                            ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md"
                            : "text-gray-300 hover:bg-white/10"
                        }`}
                        onClick={() => setActiveTab("all")}
                      >
                        All
                      </button>
                      <button
                        className={`flex-1 px-3 py-1.5 text-sm rounded-lg font-medium transition-all duration-200 ${
                          activeTab === "lost"
                            ? "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md"
                            : "text-gray-300 hover:bg-white/10"
                        }`}
                        onClick={() => setActiveTab("lost")}
                      >
                        Lost
                      </button>
                      <button
                        className={`flex-1 px-3 py-1.5 text-sm rounded-lg font-medium transition-all duration-200 ${
                          activeTab === "found"
                            ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                            : "text-gray-300 hover:bg-white/10"
                        }`}
                        onClick={() => setActiveTab("found")}
                      >
                        Found
                      </button>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search items..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2.5 pl-10 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                      />
                      <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    </div>
                  </div>

                  {/* Quick Help Section */}
                  <div className="relative p-5 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                    {/* Subtle gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/10 to-blue-600/10"></div>
                    
                    <div className="relative z-10">
                      <h3 className="text-base font-semibold text-white mb-3 flex items-center">
                        <FaInfoCircle className="text-cyan-400 mr-2" /> Quick Help
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex items-start">
                          <span className="text-blue-400 mr-2">•</span>
                          <span>Report lost or found items as soon as possible</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-400 mr-2">•</span>
                          <span>Include clear photos and specific details</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-400 mr-2">•</span>
                          <span>
                            Be specific about when and where the item was lost/found
                          </span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-400 mr-2">•</span>
                          <span>
                            Check the list regularly — new items are added daily
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Items list and form section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="relative p-6 md:p-8 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm h-full">
              {/* Subtle gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-blue-900/10 rounded-3xl"></div>
              
              <div className="relative z-10">
                {showForm ? (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-white">
                        Report {formType === "lost" ? "a Lost" : "a Found"} Item
                      </h2>
                      <button
                        onClick={() => setShowForm(false)}
                        className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white transition-colors"
                      >
                        <FaArrowLeft className="text-sm" />
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Item Title*
                        </label>
                        <input
                          type="text"
                          name="title"
                          required
                          placeholder="e.g. Blue Water Bottle"
                          value={newItem.title}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Description*
                        </label>
                        <textarea
                          name="description"
                          required
                          placeholder="Provide details about the item..."
                          value={newItem.description}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            Location*
                          </label>
                          <input
                            type="text"
                            name="location"
                            required
                            placeholder="e.g. Main Library"
                            value={newItem.location}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            Date*
                          </label>
                          <input
                            type="date"
                            name="date"
                            required
                            value={newItem.date}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            Category*
                          </label>
                          <select
                            name="category"
                            required
                            value={newItem.category}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                          >
                            <option value="">Select Category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Personal Item">Personal Item</option>
                            <option value="ID/Documents">ID/Documents</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            Contact Email*
                          </label>
                          <input
                            type="email"
                            name="contact"
                            required
                            placeholder="your@email.com"
                            value={newItem.contact}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                          />
                        </div>
                      </div>

                      {formType === "lost" && (
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-1">
                            Identifying Features
                          </label>
                          <textarea
                            name="identifyingFeatures"
                            placeholder="Describe any unique features that could help identify the item..."
                            rows={2}
                            className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Upload Image (Optional)
                        </label>
                        <div className="flex items-center justify-center w-full">
                          <label className="flex flex-col w-full h-32 border-2 border-dashed border-white/20 rounded-lg cursor-pointer hover:bg-white/5 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-7">
                              <FaCamera className="w-8 h-8 text-gray-500" />
                              <p className="pt-1 text-sm text-gray-400">
                                Click to upload an image
                              </p>
                            </div>
                            <input
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={(e) => {
                                // Handle file upload
                                setNewItem((prev) => ({
                                  ...prev,
                                  image: e.target.files[0],
                                }));
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="flex justify-end pt-4">
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="mr-3 px-4 py-2 text-sm font-medium text-white bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg transition-all duration-200 shadow-sm hover:shadow"
                        >
                          Submit Report{" "}
                          <FaArrowRight className="ml-1 inline-block" />
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-white">
                        {activeTab === "all"
                          ? "All Items"
                          : activeTab === "lost"
                          ? "Lost Items"
                          : "Found Items"}
                      </h2>
                      <span className="text-sm px-3 py-1 bg-white/10 rounded-lg text-cyan-300 font-medium border border-cyan-500/30">
                        {getFilteredItems().length} items found
                      </span>
                    </div>

                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-4 overflow-y-auto max-h-[600px] pr-2 item-list"
                    >
                      {getFilteredItems().length > 0 ? (
                        getFilteredItems().map((item) => (
                          <motion.div
                            key={item.id}
                            variants={itemVariants}
                            className="relative overflow-hidden rounded-xl border border-white/10 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                          >
                            {/* Subtle gradient glow based on type */}
                            <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${
                                item.type === "lost"
                                  ? "from-red-900/20 to-red-700/20"
                                  : "from-green-900/20 to-green-700/20"
                              } blur-md opacity-30`}>
                            </div>
                            
                            {/* Content */}
                            <div className="relative z-10 p-4 flex">
                              <div className="w-24 h-24 flex-shrink-0 bg-gray-800 rounded-lg overflow-hidden shadow-md">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <div className="ml-4 flex-1">
                                <div className="flex justify-between items-start">
                                  <h3 className="text-lg font-semibold text-white">
                                    {item.title}
                                  </h3>
                                  <span
                                    className={`text-sm px-3 py-1 rounded-lg font-medium ${
                                      item.type === "lost"
                                        ? "bg-red-900/30 text-red-400 border border-red-500/30"
                                        : "bg-green-900/30 text-green-400 border border-green-500/30"
                                    }`}
                                    style={{
                                      minWidth: "70px",
                                      textAlign: "center",
                                    }}
                                  >
                                    {item.type === "lost" ? "Lost" : "Found"}
                                  </span>
                                </div>

                                <p className="text-sm text-gray-400 mt-1">
                                  {item.description}
                                </p>

                                <div className="grid grid-cols-2 gap-2 mt-3">
                                  <div className="flex items-center text-xs text-gray-400">
                                    <FaMapMarkerAlt className="text-cyan-400 mr-1" />
                                    <span>{item.location}</span>
                                  </div>
                                  <div className="flex items-center text-xs text-gray-400">
                                    <FaCalendarAlt className="text-cyan-400 mr-1" />
                                    <span>{item.date}</span>
                                  </div>
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                  <div className="flex items-center text-xs text-gray-400">
                                    <FaTag className="text-cyan-400 mr-1" />
                                    <span>{item.category}</span>
                                  </div>
                                  <button
                                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs py-1.5 px-3.5 rounded-lg shadow-sm hover:shadow transition-all duration-200"
                                    onClick={() => openContactModal(item)}
                                  >
                                    Contact
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="text-center py-16 bg-white/5 rounded-xl border border-white/10">
                          <FaSearch className="text-gray-600 text-5xl mx-auto mb-4" />
                          <p className="text-gray-300 text-lg">
                            No matching items found.
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            Try adjusting your filters or search query.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Us Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 relative rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative p-8 text-white overflow-hidden">
              {/* Enhanced gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 to-cyan-900/95"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-4">
                  Contact Lost & Found Center
                </h2>
                <p className="mb-6 text-gray-200">
                  Have questions or need assistance with lost or found items? Our
                  team is here to help!
                </p>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="mt-1 p-2 bg-blue-700/30 rounded-lg">
                      <FaBuilding className="text-blue-300 text-lg" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-medium text-white">Campus Location</h3>
                      <p className="text-sm mt-1 text-gray-300">
                        Student Center, Room 102
                        <br />
                        Open Monday-Friday, 9:00 AM - 5:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="mt-1 p-2 bg-blue-700/30 rounded-lg">
                      <FaPhone className="text-blue-300 text-lg" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-medium text-white">Phone</h3>
                      <p className="text-sm mt-1 text-gray-300">+91 1234567890</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="mt-1 p-2 bg-blue-700/30 rounded-lg">
                      <FaEnvelope className="text-blue-300 text-lg" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-medium text-white">Email</h3>
                      <p className="text-sm mt-1 text-gray-300">
                        lostandfound@campus.edu
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-blue-800/40 rounded-lg border border-blue-600/30">
                    <h3 className="text-sm font-semibold text-blue-200 mb-3">
                      📋 Quick Guidelines
                    </h3>
                    <ul className="text-xs text-gray-300 space-y-2">
                      <li>• Provide detailed description when reporting items</li>
                      <li>• Include approximate date and location</li>
                      <li>• Check back regularly for updates</li>
                      <li>• Bring valid ID when claiming items</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative p-8 bg-gray-900">
              <div className="relative z-10">
                <h2 className="text-xl font-bold text-white mb-6">
                  Send Us a Message
                </h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400 transition-all"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="Your email address"
                        required
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400 transition-all"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="Your phone number"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400 transition-all"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      placeholder="How can we help you?"
                      rows={4}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-400 resize-none transition-all"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                    ></textarea>
                  </div>

                  {submitMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`p-4 rounded-lg text-sm font-medium ${
                        submitMessage.includes('✅') 
                          ? 'bg-green-900/70 border border-green-600 text-green-200 shadow-lg' 
                          : submitMessage.includes('📤')
                          ? 'bg-blue-900/70 border border-blue-600 text-blue-200 shadow-lg'
                          : 'bg-red-900/70 border border-red-600 text-red-200 shadow-lg'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {submitMessage.includes('✅') && <span className="text-green-400">✅</span>}
                        {submitMessage.includes('📤') && <span className="text-blue-400">📤</span>}
                        {submitMessage.includes('❌') && <span className="text-red-400">❌</span>}
                        {submitMessage.includes('⚠️') && <span className="text-yellow-400">⚠️</span>}
                        <span>{submitMessage}</span>
                      </div>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center justify-center ${
                      isSubmitting 
                        ? 'bg-gray-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
                    } text-white`}
                  >
                    <FaHeadset className="mr-2" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Contact Modal */}
      {showContactModal && selectedItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative bg-black/80 border border-white/10 backdrop-blur-md rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Gradient background for modal */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-cyan-900/10 rounded-3xl"></div>
            
            <div className="sticky top-0 backdrop-blur-md bg-black/50 p-4 border-b border-white/10 flex justify-between items-center z-10">
              <h2 className="text-xl font-bold text-white">
                Contact About {selectedItem.title}
              </h2>
              <button
                onClick={closeContactModal}
                className="text-gray-400 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6 relative z-10">
              {messageSent ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                    <FaCheckCircle className="text-green-400 text-3xl" />
                  </div>
                  <h3 className="text-xl font-bold text-green-400 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-300 mb-6 max-w-md mx-auto">
                    Your message has been sent to the owner. They will contact
                    you soon regarding the{" "}
                    {selectedItem.type === "lost" ? "lost" : "found"} item.
                  </p>
                  <div className="bg-white/5 p-4 rounded-lg inline-block border border-white/10">
                    <p className="text-sm text-gray-400">Reference Number:</p>
                    <p className="text-lg font-bold text-white">
                      LF-{selectedItem.id}-{Math.floor(Math.random() * 10000)}
                    </p>
                  </div>
                  <div className="mt-8">
                    <button
                      onClick={closeContactModal}
                      className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-2 rounded-lg transition-colors shadow-md"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="flex mb-6">
                    <div className="w-32 h-32 flex-shrink-0 bg-gray-800 rounded-lg overflow-hidden shadow-md">
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="ml-5 flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-lg font-semibold text-white">
                          {selectedItem.title}
                        </h3>
                        <span
                          className={`text-sm px-3 py-1 rounded-lg font-medium ${
                            selectedItem.type === "lost"
                              ? "bg-red-900/30 text-red-400 border border-red-500/30"
                              : "bg-green-900/30 text-green-400 border border-green-500/30"
                          }`}
                        >
                          {selectedItem.type === "lost" ? "Lost" : "Found"}
                        </span>
                      </div>

                      <p className="text-sm text-gray-400 mt-1">
                        {selectedItem.description}
                      </p>

                      <div className="grid grid-cols-2 mt-3 text-sm text-gray-300">
                        <div className="flex items-center">
                          <FaMapMarkerAlt className="text-cyan-400 mr-2" />
                          <span>{selectedItem.location}</span>
                        </div>
                        <div className="flex items-center">
                          <FaCalendarAlt className="text-cyan-400 mr-2" />
                          <span>{selectedItem.date}</span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center">
                        <FaTag className="text-cyan-400 mr-2" />
                        <span className="text-sm text-gray-300">
                          {selectedItem.category}
                        </span>
                      </div>

                      {selectedItem.reward && selectedItem.type === "lost" && (
                        <div className="mt-2 bg-yellow-900/30 text-yellow-300 px-3 py-1 rounded-lg inline-block text-sm border border-yellow-600/30">
                          Reward: {selectedItem.reward}
                        </div>
                      )}
                    </div>
                  </div>

                  {selectedItem.identifyingFeatures && (
                    <div className="mb-6 bg-white/5 p-4 rounded-lg border border-white/10">
                      <h4 className="font-medium text-white mb-1">
                        Identifying Features:
                      </h4>
                      <p className="text-sm text-gray-300">
                        {selectedItem.identifyingFeatures}
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Your Name*
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Your Email*
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="Your email address"
                          className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                          Your Phone*
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="Your phone number"
                          className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">
                        Message*
                      </label>
                      <textarea
                        required
                        placeholder={
                          selectedItem.type === "lost"
                            ? "Please describe any identifying details about the item that only the owner would know..."
                            : "Please let the person know how they can retrieve their lost item..."
                        }
                        rows={5}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-500"
                      />
                    </div>

                    <div className="bg-blue-900/30 p-4 rounded-lg border border-blue-700/30">
                      <div className="flex items-start">
                        <FaInfoCircle className="text-blue-400 mt-0.5 mr-2" />
                        <div className="text-sm text-blue-300">
                          <p className="font-medium mb-1">
                            Contact Information
                          </p>
                          <p className="mb-1">
                            <strong>Posted by:</strong> {selectedItem.postedBy}
                          </p>
                          <p className="mb-1">
                            <strong>Email:</strong> {selectedItem.contact}
                          </p>
                          <p>
                            <strong>Phone:</strong> {selectedItem.phone}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-2">
                      <button
                        type="button"
                        onClick={closeContactModal}
                        className="px-4 py-2 border border-gray-700 text-gray-300 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all"
                      >
                        <FaComment className="inline-block mr-1.5" />
                        Send Message
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Add custom styles for scrollbar */}
      <style jsx="true">{`
        .item-list::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        .item-list::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        
        .item-list::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        
        .item-list::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </ModernLayout>
  );
};

export default LostFoundModern;
