const Book = require('../models/Book'); // Import the Book Model

// 1. Get All Books (Query from Database, Replace Original Array)
const getAllBooks = async () => {
  return await Book.find(); // Mongoose Query for All Books
};

// 2. Get a Single Book by ID
const getBookById = async (id) => {
  return await Book.findById(id); // Mongoose Query by ID
};

// 3. Add a New Book
const addBook = async (bookData) => {
  const newBook = new Book(bookData); // Create a Model Instance
  return await newBook.save(); // Save to Database
};

// 4. Update a Book
const updateBook = async (id, bookData) => {
  // Update by ID and Return Updated Data
  return await Book.findByIdAndUpdate(id, bookData, { new: true, runValidators: true });
};

// 5. Delete a Book
const deleteBook = async (id) => {
  return await Book.findByIdAndDelete(id); // Delete by ID
};

module.exports = {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook
};