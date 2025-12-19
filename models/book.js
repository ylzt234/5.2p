const mongoose = require('mongoose');

// Book Model (Custom Fields: ISBN, Publication Year, Category – Different from Sample Code)
const bookSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Book title cannot be empty'],
    trim: true 
  },
  author: { 
    type: String, 
    required: true,
    trim: true 
  },
  isbn: { 
    type: String, 
    required: true,
    unique: true, // Unique ISBN
    trim: true 
  },
  publishYear: { 
    type: Number, 
    min: [1000, 'Invalid publication year format'],
    max: [new Date().getFullYear(), 'Publication year cannot exceed the current year'] 
  },
  category: { 
    type: String, 
    enum: ['Fiction', 'Technology', 'History', 'Literature', 'Biography'], // Limited Categories
    default: 'Fiction' 
  },
  summary: { 
    type: String, 
    trim: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Book', bookSchema);