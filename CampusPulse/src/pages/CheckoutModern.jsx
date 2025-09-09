import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import ModernLayout from "../components/Layout/ModernLayout";
import { FaArrowLeft, FaEnvelope, FaCheck, FaSpinner, FaShoppingCart, FaTrash, FaReceipt } from "react-icons/fa";

const CheckoutModern = ({ cartItems, clearCart }) => {
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);
  const [tokenNo, setTokenNo] = useState(null);
  const [currentDateTime, setCurrentDateTime] = useState("2025-04-06 04:58:11");
  const [emailSent, setEmailSent] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  // Current user
  const currentUser = "tanishyadav06012005";
  const userEmail = "tanishyadav06012005@gmail.com";

  // Update current date time
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const formatted =
        now.getFullYear() +
        "-" +
        String(now.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(now.getDate()).padStart(2, "0") +
        " " +
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0") +
        ":" +
        String(now.getSeconds()).padStart(2, "0");
      setCurrentDateTime(formatted);
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate total price
  const total = cartItems.reduce((sum, item) => {
    const quantity = item.quantity || 1;
    return sum + item.price * quantity;
  }, 0);

  // Handle order completion
  const handleCompleteOrder = () => {
    // Generate token based on current date and queue position
    const queuePosition = Math.floor(Math.random() * 15) + 1;
    const newToken = parseInt(`4${queuePosition.toString().padStart(3, "0")}`);
    setTokenNo(newToken);
    setIsOrdered(true);

    // Simulate sending email
    sendOrderConfirmationEmail(newToken);
  };

  // Simulate sending email to the user
  const sendOrderConfirmationEmail = (token) => {
    setSendingEmail(true);

    // Simulate API call with a delay
    setTimeout(() => {
      console.log(`Email sent to ${userEmail} with order token: ${token}`);
      setSendingEmail(false);
      setEmailSent(true);
    }, 2000);
  };

  // Handle return to home
  const handleReturnHome = () => {
    clearCart();
    navigate("/home");
  };

  // Format date for receipt
  const formatReceiptDate = () => {
    const date = new Date();
    return `${date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })} at ${date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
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
    <ModernLayout cartItems={cartItems} onCartClick={() => {}}>
      <div className="container mx-auto px-4 py-16">
        {/* Page Header with Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <Link
            to="/canteen"
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Menu</span>
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 text-transparent bg-clip-text">
            Your Order
          </h1>
          <div className="w-24"></div> {/* Empty div for balanced layout */}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <div className="relative p-6 md:p-8 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm h-full">
              {/* Subtle gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 to-red-900/10 rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <FaShoppingCart className="text-orange-400" />
                    <h2 className="text-xl font-bold text-white">Order Summary</h2>
                  </div>
                  <div className="text-sm px-3 py-1 bg-white/10 rounded-lg text-orange-300 font-medium border border-orange-500/30">
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                  </div>
                </div>

                {cartItems.length === 0 ? (
                  <div className="py-12 text-center">
                    <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      <FaShoppingCart className="text-3xl text-gray-500" />
                    </div>
                    <p className="text-lg text-gray-400 mb-6">Your cart is empty</p>
                    <button
                      onClick={() => navigate("/canteen")}
                      className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow"
                    >
                      Go to Menu
                    </button>
                  </div>
                ) : (
                  <>
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-4 mb-6"
                    >
                      {cartItems.map((item, index) => (
                        <motion.div
                          key={index}
                          variants={itemVariants}
                          className="relative overflow-hidden rounded-xl border border-white/10 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 p-4 flex items-center"
                        >
                          <div className="flex items-center gap-4 flex-1">
                            <div className="w-16 h-16 rounded-lg overflow-hidden">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-white font-medium">{item.name}</h3>
                              <p className="text-sm text-gray-400">
                                Size: {item.size}
                              </p>
                              {item.quantity && item.quantity > 1 && (
                                <div className="inline-block px-2 py-1 bg-white/10 rounded text-xs text-gray-300 mt-1">
                                  Qty: {item.quantity}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-white">
                              ₹{item.price * (item.quantity || 1)}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                      <div className="flex justify-between items-center">
                        <p className="text-gray-300">Subtotal</p>
                        <p className="text-white">₹{total}</p>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-gray-300">Service Fee</p>
                        <p className="text-white">₹0</p>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                        <p className="text-lg font-bold text-white">Total</p>
                        <p className="text-xl font-bold text-orange-400">₹{total}</p>
                      </div>
                    </div>

                    {!isOrdered && (
                      <button
                        onClick={handleCompleteOrder}
                        className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 rounded-xl font-medium transition-all w-full shadow-md hover:shadow-lg"
                      >
                        Book Order
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Order Confirmation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative p-6 md:p-8 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm h-full">
              {/* Subtle gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-orange-900/10 rounded-3xl"></div>
              
              <div className="relative z-10">
                {isOrdered ? (
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-6">
                      <FaReceipt className="text-orange-400" />
                      <h2 className="text-xl font-bold text-white">Order Confirmed</h2>
                    </div>

                    <div className="flex flex-col items-center mb-6 w-full">
                      {/* Token Display */}
                      <div className="relative overflow-hidden rounded-xl p-6 w-full max-w-md border border-orange-500/30">
                        {/* Gradient background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-red-600/20"></div>
                        
                        <div className="relative z-10 text-center mb-4">
                          <h3 className="text-sm uppercase tracking-wider font-medium text-gray-400">
                            Your Order Token
                          </h3>
                          <div className="text-5xl font-bold my-3 bg-gradient-to-r from-orange-400 to-red-400 text-transparent bg-clip-text">
                            #{tokenNo}
                          </div>
                          <p className="text-sm text-gray-400">
                            Present this token at the counter to collect your order
                          </p>
                        </div>
                        <div className="border-t border-white/10 pt-4 text-sm text-gray-300">
                          <div className="flex justify-between">
                            <span>Date:</span>
                            <span>{formatReceiptDate()}</span>
                          </div>
                          <div className="flex justify-between mt-1">
                            <span>Items:</span>
                            <span>{cartItems.length}</span>
                          </div>
                          <div className="flex justify-between mt-1 font-medium">
                            <span>Total:</span>
                            <span className="text-orange-400">₹{total}</span>
                          </div>
                        </div>
                      </div>

                      {/* Email Receipt Status */}
                      <div className="mt-6 w-full max-w-md">
                        <div
                          className={`relative overflow-hidden rounded-lg p-4 border ${
                            emailSent
                              ? "border-green-500/30"
                              : sendingEmail
                              ? "border-blue-500/30"
                              : "border-white/10"
                          }`}
                        >
                          {/* Subtle gradient background */}
                          <div className={`absolute inset-0 ${
                            emailSent
                              ? "bg-green-900/10"
                              : sendingEmail
                              ? "bg-blue-900/10"
                              : "bg-white/5"
                          }`}></div>
                          
                          <div className="relative z-10">
                            {emailSent ? (
                              <div className="flex items-center text-green-400">
                                <div className="bg-green-900/30 p-2 rounded-full mr-3 border border-green-500/30">
                                  <FaCheck className="text-green-400" />
                                </div>
                                <div>
                                  <p className="font-medium text-white">Receipt Sent!</p>
                                  <p className="text-sm text-green-400">
                                    Order receipt sent to your email
                                  </p>
                                </div>
                              </div>
                            ) : sendingEmail ? (
                              <div className="flex items-center text-blue-400">
                                <div className="bg-blue-900/30 p-2 rounded-full mr-3 border border-blue-500/30">
                                  <FaSpinner className="text-blue-400 animate-spin" />
                                </div>
                                <div>
                                  <p className="font-medium text-white">Sending Receipt...</p>
                                  <p className="text-sm text-blue-400">
                                    Sending order details to {userEmail}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center text-gray-400">
                                <div className="bg-white/10 p-2 rounded-full mr-3">
                                  <FaEnvelope className="text-gray-300" />
                                </div>
                                <div>
                                  <p className="font-medium text-white">Email Receipt</p>
                                  <p className="text-sm text-gray-400">
                                    Receipt will be sent to {userEmail}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="w-full p-4 border border-white/10 bg-white/5 rounded-lg">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-sm text-gray-400">Current Date and Time:</p>
                          <p className="font-medium text-white">{currentDateTime}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Ordered by:</p>
                          <p className="font-medium text-white">{currentUser}</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleReturnHome}
                      className="mt-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white py-3 rounded-xl font-medium transition-all w-full shadow-md hover:shadow-lg"
                    >
                      Return to Menu
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col justify-center h-full">
                    <div className="flex items-center gap-2 mb-6">
                      <FaReceipt className="text-orange-400" />
                      <h2 className="text-xl font-bold text-white">Checkout Info</h2>
                    </div>
                  
                    <div className="relative overflow-hidden rounded-xl p-6 border border-white/10 mb-6">
                      {/* Subtle gradient background */}
                      <div className="absolute inset-0 bg-white/5"></div>
                      
                      <div className="relative z-10">
                        <h3 className="text-lg font-medium text-white mb-4">
                          Checkout Instructions
                        </h3>
                        <p className="text-gray-400 mb-4">
                          Review your order details and click "Book Order" to get your
                          order token and email receipt.
                        </p>
                        <div className="p-4 bg-yellow-900/30 rounded-lg border border-yellow-500/30 text-yellow-300 text-sm">
                          <p>
                            Payment can be made at the counter when collecting your
                            order.
                          </p>
                          <p className="mt-2 flex items-center">
                            <FaEnvelope className="mr-2" />
                            Token will be shared via email
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border border-white/10 bg-white/5 rounded-lg mt-auto">
                      <div className="flex justify-between">
                        <div>
                          <p className="text-sm text-gray-400">Current Date and Time:</p>
                          <p className="font-medium text-white">{currentDateTime}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">User:</p>
                          <p className="font-medium text-white">{currentUser}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </ModernLayout>
  );
};

export default CheckoutModern;
