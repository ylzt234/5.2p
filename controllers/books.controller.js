/**
 * Book Controller
 * Handles HTTP request/response logic for book endpoints
 * Acts as middleware between routes and service layer
 */

// Import the book service (business logic/data layer)
const bookService = require('../services/books.service');

/**
 * Controller to handle GET /api/books request
 * Retrieves all books and returns them as JSON
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getAllBooks = (req, res) => {
  try {
    const books = bookService.getAllBooks();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve books' });
  }
};

/**
 * Controller to handle GET /api/books/:id request
 * Retrieves a single book by ID and returns it as JSON
 * @param {Object} req - Express request object (contains ID in params)
 * @param {Object} res - Express response object
 */
const getBookById = (req, res) => {
  try {
    const { id } = req.params;
    const book = bookService.getBookById(id);
    
    if (book) {
      res.status(200).json(book);
    } else {
      res.status(404).json({ error: `Book with ID ${id} not found` });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve book' });
  }
};

// Export controller functions for route usage
module.exports = {
  getAllBooks,
  getBookById
};