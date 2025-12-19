require('dotenv').config(); // Load Environment Variables
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const booksRoutes = require('./routes/books.routes'); // Existing Routes

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 3000; // Port (Default: 3000)

// Core Middleware (Missing Supplements)
app.use(cors()); // Allow Cross-Origin Requests (Required for Frontend API Calls)
app.use(express.json()); // Parse JSON Request Bodies (Receive Book Data Submitted by Frontend)
app.use(express.static('public')); // Host Static Files (e.g., index.html)

// Route Registration (Retain Existing Logic)
app.use('/api/books', booksRoutes); // Book API Route Prefix: /api/books

// Connect to MongoDB Database (Critical Missing Part)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB database connected successfully'))
  .catch(err => console.error('❌ MongoDB connection failed:', err.message));

// Start the Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});