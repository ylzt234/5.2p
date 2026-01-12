/**
 * Book Routes
 * Defines API endpoints for book operations (read-only)
 * Maps HTTP requests to controller functions
 */

const express = require('express');
const router = express.Router();
const bookController = require('../controllers/books.controller');

// Define routes (exact as per requirements)
router.get('/books', bookController.getAllBooks); // GET /api/books
router.get('/books/:id', bookController.getBookById); // GET /api/books/:id

// Export router to be mounted in the main app
module.exports = router;