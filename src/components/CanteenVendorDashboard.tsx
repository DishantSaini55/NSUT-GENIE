import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaSignOutAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaCheckCircle,
  FaClock,
  FaRupeeSign,
  FaUtensils,
  FaChartLine,
  FaUsers,
  FaBell,
  FaCalendarAlt,
  FaStar,
  FaBox,
} from "react-icons/fa";
import { motion } from "framer-motion";

interface Order {
  id: number;
  customerName: string;
  rollNumber: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: "pending" | "preparing" | "ready" | "completed";
  orderTime: string;
  estimatedTime?: string;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  availability: boolean;
  preparationTime: string;
  image: string;
}

const VendorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 1001,
      customerName: "Rahul Sharma",
      rollNumber: "2022UCS1234",
      items: [
        { name: "Chicken Biryani", quantity: 1, price: 120 },
        { name: "Cold Coffee", quantity: 1, price: 40 }
      ],
      total: 160,
      status: "pending",
      orderTime: "10:30 AM",
      estimatedTime: "15-20 min"
    },
    {
      id: 1002,
      customerName: "Priya Singh",
      rollNumber: "2022UCS5678",
      items: [
        { name: "Veg Thali", quantity: 2, price: 80 },
        { name: "Masala Dosa", quantity: 1, price: 60 }
      ],
      total: 220,
      status: "preparing",
      orderTime: "10:45 AM",
      estimatedTime: "10-15 min"
    },
    {
      id: 1003,
      customerName: "Amit Kumar",
      rollNumber: "2022UCS9012",
      items: [
        { name: "Samosa", quantity: 4, price: 15 }
      ],
      total: 60,
      status: "ready",
      orderTime: "11:00 AM"
    }
  ]);

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: 1,
      name: "Chicken Biryani",
      description: "Aromatic basmati rice with tender chicken pieces",
      price: 120,
      category: "Main Course",
      isVeg: false,
      availability: true,
      preparationTime: "15-20 min",
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      name: "Veg Thali",
      description: "Complete meal with dal, sabzi, roti, rice",
      price: 80,
      category: "Main Course",
      isVeg: true,
      availability: true,
      preparationTime: "10-15 min",
      image: "/api/placeholder/300/200"
    }
  ]);

  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Calculate statistics
  const todayOrders = orders.length;
  const todayRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(order => order.status === "pending").length;
  const completedOrders = orders.filter(order => order.status === "completed").length;

  // Update order status
  const updateOrderStatus = (orderId: number, newStatus: Order["status"]) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus }
        : order
    ));
  };

  // Toggle item availability
  const toggleItemAvailability = (itemId: number) => {
    setMenuItems(prev => prev.map(item =>
      item.id === itemId
        ? { ...item, availability: !item.availability }
        : item
    ));
  };

  // Delete menu item
  const deleteMenuItem = (itemId: number) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setMenuItems(prev => prev.filter(item => item.id !== itemId));
    }
  };

  const handleLogout = () => {
    navigate('/canteen/login');
  };

  const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; color: string }> = 
    ({ title, value, icon, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${color}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-full bg-opacity-20 ${color.replace('border-l-', 'bg-')}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="p-2 rounded-lg bg-orange-100 text-orange-600 hover:bg-orange-200 transition-colors"
              >
                <FaHome className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Vendor Dashboard</h1>
                <p className="text-sm text-gray-600">Spice Garden - Campus Canteen</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                <FaBell className="w-5 h-5" />
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center space-x-2"
              >
                <FaSignOutAlt className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white rounded-lg p-1 mb-8 shadow-sm">
          {[
            { id: "overview", label: "Overview", icon: <FaChartLine /> },
            { id: "orders", label: "Orders", icon: <FaUtensils /> },
            { id: "menu", label: "Menu Management", icon: <FaBox /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? "bg-orange-500 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.icon}
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Today's Orders"
                value={todayOrders}
                icon={<FaUtensils className="w-6 h-6 text-blue-600" />}
                color="border-l-blue-500"
              />
              <StatCard
                title="Today's Revenue"
                value={`₹${todayRevenue}`}
                icon={<FaRupeeSign className="w-6 h-6 text-green-600" />}
                color="border-l-green-500"
              />
              <StatCard
                title="Pending Orders"
                value={pendingOrders}
                icon={<FaClock className="w-6 h-6 text-yellow-600" />}
                color="border-l-yellow-500"
              />
              <StatCard
                title="Completed Today"
                value={completedOrders}
                icon={<FaCheckCircle className="w-6 h-6 text-purple-600" />}
                color="border-l-purple-500"
              />
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Recent Orders</h3>
              <div className="space-y-4">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">Order #{order.id}</h4>
                      <p className="text-sm text-gray-600">{order.customerName} • {order.orderTime}</p>
                      <p className="text-sm text-gray-500">
                        {order.items.map(item => `${item.quantity}x ${item.name}`).join(", ")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">₹{order.total}</p>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium mt-1 ${
                        order.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                        order.status === "preparing" ? "bg-blue-100 text-blue-800" :
                        order.status === "ready" ? "bg-green-100 text-green-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Order Management</h2>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <FaCalendarAlt className="inline mr-2" />
                  Filter by Date
                </button>
              </div>
            </div>

            <div className="grid gap-6">
              {orders.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">Order #{order.id}</h3>
                      <p className="text-gray-600">{order.customerName} • {order.rollNumber}</p>
                      <p className="text-sm text-gray-500">Ordered at {order.orderTime}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">₹{order.total}</p>
                      {order.estimatedTime && (
                        <p className="text-sm text-gray-500">ETA: {order.estimatedTime}</p>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Order Items:</h4>
                    <div className="space-y-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.name}</span>
                          <span>₹{item.quantity * item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {order.status === "pending" && (
                        <button
                          onClick={() => updateOrderStatus(order.id, "preparing")}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          Start Preparing
                        </button>
                      )}
                      {order.status === "preparing" && (
                        <button
                          onClick={() => updateOrderStatus(order.id, "ready")}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        >
                          Mark Ready
                        </button>
                      )}
                      {order.status === "ready" && (
                        <button
                          onClick={() => updateOrderStatus(order.id, "completed")}
                          className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                        >
                          Complete Order
                        </button>
                      )}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                      order.status === "preparing" ? "bg-blue-100 text-blue-800" :
                      order.status === "ready" ? "bg-green-100 text-green-800" :
                      "bg-gray-100 text-gray-800"
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Menu Management Tab */}
        {activeTab === "menu" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Menu Management</h2>
              <button
                onClick={() => setShowAddItemModal(true)}
                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center space-x-2"
              >
                <FaPlus className="w-4 h-4" />
                <span>Add New Item</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.availability ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {item.availability ? "Available" : "Unavailable"}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{item.category}</span>
                      <span>{item.preparationTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-green-600">₹{item.price}</span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => toggleItemAvailability(item.id)}
                          className={`p-2 rounded-lg ${
                            item.availability
                              ? "bg-red-100 text-red-600 hover:bg-red-200"
                              : "bg-green-100 text-green-600 hover:bg-green-200"
                          }`}
                          title={item.availability ? "Mark Unavailable" : "Mark Available"}
                        >
                          <FaEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingItem(item)}
                          className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200"
                          title="Edit Item"
                        >
                          <FaEdit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteMenuItem(item.id)}
                          className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                          title="Delete Item"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Item Modal */}
      {showAddItemModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-xl font-semibold mb-4">Add New Menu Item</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Item Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                placeholder="Description"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="number"
                placeholder="Price (₹)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Select Category</option>
                <option value="Main Course">Main Course</option>
                <option value="Snacks">Snacks</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts">Desserts</option>
              </select>
              <input
                type="text"
                placeholder="Preparation Time"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowAddItemModal(false)}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                >
                  Add Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorDashboard;
