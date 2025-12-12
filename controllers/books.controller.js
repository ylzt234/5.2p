const booksService = require('../services/books.service');

// Controller methods
const booksController = {
  // Handle GET /api/books
  getAllBooks: (req, res) => {
    try {
      const books = booksService.getAllBooks();
      res.status(200).json(books);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching books', error: error.message });
    }
  },

  // Handle GET /api/books/:id
  getBookById: (req, res) => {
    try {
      const { id } = req.params;
      const book = booksService.getBookById(id);
      
      if (book) {
        res.status(200).json(book);
      } else {
        res.status(404).json({ message: 'Book not found' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Error fetching book', error: error.message });
    }
  }
};

module.exports = booksController;