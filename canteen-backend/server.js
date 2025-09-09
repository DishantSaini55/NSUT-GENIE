const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'canteen_db'
};

// Create database connection
async function createConnection() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    return connection;
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

// Email configuration
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Initialize database tables
async function initializeDatabase() {
  const connection = await createConnection();
  
  try {
    // Create users table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        roll_number VARCHAR(50) UNIQUE,
        vendor_id VARCHAR(50) UNIQUE,
        password VARCHAR(255) NOT NULL,
        user_type ENUM('student', 'vendor') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create menu_items table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        vendor_id INT,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        category VARCHAR(100),
        is_veg BOOLEAN DEFAULT true,
        availability BOOLEAN DEFAULT true,
        preparation_time VARCHAR(50),
        image_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vendor_id) REFERENCES users(id)
      )
    `);

    // Create orders table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        student_id INT,
        vendor_id INT,
        total_amount DECIMAL(10, 2) NOT NULL,
        status ENUM('pending', 'preparing', 'ready', 'completed', 'cancelled') DEFAULT 'pending',
        order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        estimated_time VARCHAR(50),
        special_instructions TEXT,
        FOREIGN KEY (student_id) REFERENCES users(id),
        FOREIGN KEY (vendor_id) REFERENCES users(id)
      )
    `);

    // Create order_items table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT,
        menu_item_id INT,
        quantity INT NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
      )
    `);

    console.log('Database tables initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    await connection.end();
  }
}

// Authentication Routes

// Student Registration
app.post('/api/auth/register/student', async (req, res) => {
  const { fullName, email, rollNumber, password } = req.body;
  
  try {
    const connection = await createConnection();
    
    // Check if user already exists
    const [existingUsers] = await connection.execute(
      'SELECT * FROM users WHERE email = ? OR roll_number = ?',
      [email, rollNumber]
    );
    
    if (existingUsers.length > 0) {
      await connection.end();
      return res.status(400).json({ error: 'User already exists with this email or roll number' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert new user
    await connection.execute(
      'INSERT INTO users (full_name, email, roll_number, password, user_type) VALUES (?, ?, ?, ?, ?)',
      [fullName, email, rollNumber, hashedPassword, 'student']
    );
    
    await connection.end();
    
    // Send welcome email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Campus Canteen!',
      html: `
        <h2>Welcome to Campus Canteen, ${fullName}!</h2>
        <p>Your account has been created successfully.</p>
        <p>Roll Number: ${rollNumber}</p>
        <p>You can now log in and start ordering your favorite food!</p>
      `
    });
    
    res.status(201).json({ message: 'Student registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Vendor Registration
app.post('/api/auth/register/vendor', async (req, res) => {
  const { fullName, email, vendorId, password } = req.body;
  
  try {
    const connection = await createConnection();
    
    // Check if vendor already exists
    const [existingVendors] = await connection.execute(
      'SELECT * FROM users WHERE email = ? OR vendor_id = ?',
      [email, vendorId]
    );
    
    if (existingVendors.length > 0) {
      await connection.end();
      return res.status(400).json({ error: 'Vendor already exists with this email or vendor ID' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert new vendor
    await connection.execute(
      'INSERT INTO users (full_name, email, vendor_id, password, user_type) VALUES (?, ?, ?, ?, ?)',
      [fullName, email, vendorId, hashedPassword, 'vendor']
    );
    
    await connection.end();
    
    res.status(201).json({ message: 'Vendor registered successfully' });
  } catch (error) {
    console.error('Vendor registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const { identifier, password, userType } = req.body; // identifier can be rollNumber or vendorId
  
  try {
    const connection = await createConnection();
    
    let query = 'SELECT * FROM users WHERE user_type = ?';
    let params = [userType];
    
    if (userType === 'student') {
      query += ' AND roll_number = ?';
    } else {
      query += ' AND vendor_id = ?';
    }
    params.push(identifier);
    
    const [users] = await connection.execute(query, params);
    
    if (users.length === 0) {
      await connection.end();
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const user = users[0];
    
    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      await connection.end();
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        userType: user.user_type,
        email: user.email 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    await connection.end();
    
    res.json({
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        userType: user.user_type,
        rollNumber: user.roll_number,
        vendorId: user.vendor_id
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Menu Management Routes

// Get all menu items
app.get('/api/menu', async (req, res) => {
  try {
    const connection = await createConnection();
    
    const [menuItems] = await connection.execute(`
      SELECT m.*, u.full_name as vendor_name 
      FROM menu_items m 
      JOIN users u ON m.vendor_id = u.id 
      WHERE m.availability = true
      ORDER BY m.category, m.name
    `);
    
    await connection.end();
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get vendor's menu items
app.get('/api/vendor/menu', verifyToken, async (req, res) => {
  try {
    const connection = await createConnection();
    
    const [menuItems] = await connection.execute(
      'SELECT * FROM menu_items WHERE vendor_id = ? ORDER BY category, name',
      [req.user.userId]
    );
    
    await connection.end();
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching vendor menu:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add menu item (vendor only)
app.post('/api/vendor/menu', verifyToken, async (req, res) => {
  if (req.user.userType !== 'vendor') {
    return res.status(403).json({ error: 'Access denied. Vendors only.' });
  }
  
  const { name, description, price, category, isVeg, preparationTime, imageUrl } = req.body;
  
  try {
    const connection = await createConnection();
    
    await connection.execute(
      'INSERT INTO menu_items (vendor_id, name, description, price, category, is_veg, preparation_time, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [req.user.userId, name, description, price, category, isVeg, preparationTime, imageUrl]
    );
    
    await connection.end();
    res.status(201).json({ message: 'Menu item added successfully' });
  } catch (error) {
    console.error('Error adding menu item:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update menu item availability
app.patch('/api/vendor/menu/:itemId/availability', verifyToken, async (req, res) => {
  if (req.user.userType !== 'vendor') {
    return res.status(403).json({ error: 'Access denied. Vendors only.' });
  }
  
  const { itemId } = req.params;
  const { availability } = req.body;
  
  try {
    const connection = await createConnection();
    
    await connection.execute(
      'UPDATE menu_items SET availability = ? WHERE id = ? AND vendor_id = ?',
      [availability, itemId, req.user.userId]
    );
    
    await connection.end();
    res.json({ message: 'Item availability updated successfully' });
  } catch (error) {
    console.error('Error updating item availability:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Order Management Routes

// Place order (student only)
app.post('/api/orders', verifyToken, async (req, res) => {
  if (req.user.userType !== 'student') {
    return res.status(403).json({ error: 'Access denied. Students only.' });
  }
  
  const { items, vendorId, specialInstructions } = req.body;
  
  try {
    const connection = await createConnection();
    
    // Calculate total amount
    let totalAmount = 0;
    for (const item of items) {
      const [menuItem] = await connection.execute(
        'SELECT price FROM menu_items WHERE id = ?',
        [item.menuItemId]
      );
      totalAmount += menuItem[0].price * item.quantity;
    }
    
    // Create order
    const [orderResult] = await connection.execute(
      'INSERT INTO orders (student_id, vendor_id, total_amount, special_instructions) VALUES (?, ?, ?, ?)',
      [req.user.userId, vendorId, totalAmount, specialInstructions]
    );
    
    const orderId = orderResult.insertId;
    
    // Add order items
    for (const item of items) {
      const [menuItem] = await connection.execute(
        'SELECT price FROM menu_items WHERE id = ?',
        [item.menuItemId]
      );
      
      await connection.execute(
        'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.menuItemId, item.quantity, menuItem[0].price]
      );
    }
    
    await connection.end();
    
    // Send order confirmation email
    const [student] = await (await createConnection()).execute(
      'SELECT email, full_name FROM users WHERE id = ?',
      [req.user.userId]
    );
    
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: student[0].email,
      subject: 'Order Confirmation - Campus Canteen',
      html: `
        <h2>Order Confirmation</h2>
        <p>Dear ${student[0].full_name},</p>
        <p>Your order #${orderId} has been placed successfully!</p>
        <p>Total Amount: ₹${totalAmount}</p>
        <p>Your order is being prepared. You will be notified when it's ready.</p>
        <p>Thank you for using Campus Canteen!</p>
      `
    });
    
    res.status(201).json({ 
      message: 'Order placed successfully', 
      orderId: orderId,
      totalAmount: totalAmount 
    });
  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get vendor orders
app.get('/api/vendor/orders', verifyToken, async (req, res) => {
  if (req.user.userType !== 'vendor') {
    return res.status(403).json({ error: 'Access denied. Vendors only.' });
  }
  
  try {
    const connection = await createConnection();
    
    const [orders] = await connection.execute(`
      SELECT o.*, u.full_name as customer_name, u.roll_number
      FROM orders o
      JOIN users u ON o.student_id = u.id
      WHERE o.vendor_id = ?
      ORDER BY o.order_time DESC
    `, [req.user.userId]);
    
    // Get order items for each order
    for (const order of orders) {
      const [orderItems] = await connection.execute(`
        SELECT oi.*, m.name as item_name
        FROM order_items oi
        JOIN menu_items m ON oi.menu_item_id = m.id
        WHERE oi.order_id = ?
      `, [order.id]);
      
      order.items = orderItems;
    }
    
    await connection.end();
    res.json(orders);
  } catch (error) {
    console.error('Error fetching vendor orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update order status
app.patch('/api/vendor/orders/:orderId/status', verifyToken, async (req, res) => {
  if (req.user.userType !== 'vendor') {
    return res.status(403).json({ error: 'Access denied. Vendors only.' });
  }
  
  const { orderId } = req.params;
  const { status } = req.body;
  
  try {
    const connection = await createConnection();
    
    await connection.execute(
      'UPDATE orders SET status = ? WHERE id = ? AND vendor_id = ?',
      [status, orderId, req.user.userId]
    );
    
    // Get order and student details for notification
    const [orderDetails] = await connection.execute(`
      SELECT o.*, u.email, u.full_name
      FROM orders o
      JOIN users u ON o.student_id = u.id
      WHERE o.id = ?
    `, [orderId]);
    
    const order = orderDetails[0];
    
    await connection.end();
    
    // Send status update email
    let emailSubject = '';
    let emailMessage = '';
    
    switch (status) {
      case 'preparing':
        emailSubject = 'Order Being Prepared';
        emailMessage = 'Your order is now being prepared!';
        break;
      case 'ready':
        emailSubject = 'Order Ready for Pickup';
        emailMessage = 'Your order is ready! Please come to the canteen to collect it.';
        break;
      case 'completed':
        emailSubject = 'Order Completed';
        emailMessage = 'Thank you! Your order has been completed.';
        break;
    }
    
    if (emailSubject) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: order.email,
        subject: `${emailSubject} - Order #${orderId}`,
        html: `
          <h2>${emailSubject}</h2>
          <p>Dear ${order.full_name},</p>
          <p>${emailMessage}</p>
          <p>Order #${orderId} - ₹${order.total_amount}</p>
          <p>Campus Canteen</p>
        `
      });
    }
    
    res.json({ message: 'Order status updated successfully' });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get student orders
app.get('/api/student/orders', verifyToken, async (req, res) => {
  if (req.user.userType !== 'student') {
    return res.status(403).json({ error: 'Access denied. Students only.' });
  }
  
  try {
    const connection = await createConnection();
    
    const [orders] = await connection.execute(`
      SELECT o.*, u.full_name as vendor_name
      FROM orders o
      JOIN users u ON o.vendor_id = u.id
      WHERE o.student_id = ?
      ORDER BY o.order_time DESC
    `, [req.user.userId]);
    
    // Get order items for each order
    for (const order of orders) {
      const [orderItems] = await connection.execute(`
        SELECT oi.*, m.name as item_name
        FROM order_items oi
        JOIN menu_items m ON oi.menu_item_id = m.id
        WHERE oi.order_id = ?
      `, [order.id]);
      
      order.items = orderItems;
    }
    
    await connection.end();
    res.json(orders);
  } catch (error) {
    console.error('Error fetching student orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Analytics Routes (Vendor)
app.get('/api/vendor/analytics', verifyToken, async (req, res) => {
  if (req.user.userType !== 'vendor') {
    return res.status(403).json({ error: 'Access denied. Vendors only.' });
  }
  
  try {
    const connection = await createConnection();
    
    // Today's stats
    const [todayStats] = await connection.execute(`
      SELECT 
        COUNT(*) as today_orders,
        COALESCE(SUM(total_amount), 0) as today_revenue
      FROM orders 
      WHERE vendor_id = ? AND DATE(order_time) = CURDATE()
    `, [req.user.userId]);
    
    // Overall stats
    const [overallStats] = await connection.execute(`
      SELECT 
        COUNT(*) as total_orders,
        COALESCE(SUM(total_amount), 0) as total_revenue
      FROM orders 
      WHERE vendor_id = ?
    `, [req.user.userId]);
    
    // Status distribution
    const [statusStats] = await connection.execute(`
      SELECT status, COUNT(*) as count
      FROM orders 
      WHERE vendor_id = ? AND DATE(order_time) = CURDATE()
      GROUP BY status
    `, [req.user.userId]);
    
    await connection.end();
    
    res.json({
      today: todayStats[0],
      overall: overallStats[0],
      statusDistribution: statusStats
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Canteen API is running' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

// Initialize database and start server
initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Canteen API server running on port ${PORT}`);
  });
}).catch(error => {
  console.error('Failed to initialize database:', error);
  process.exit(1);
});

module.exports = app;
