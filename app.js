/**
 * Main Express Application
 * Sets up server, middleware, routes, and static files
 * Follows MVC pattern as per week 5 prac
 */

const express = require('express');
const app = express();
const bookRoutes = require('./routes/books.routes');
const path = require('path');

// Configure middleware
app.use(express.json()); // Parse JSON request bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files from /public

// Mount API routes
app.use('/api', bookRoutes); // All book routes are prefixed with /api

// Define port (compatible with Codespaces dynamic port)
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Access the app at: http://localhost:${PORT}`);
});