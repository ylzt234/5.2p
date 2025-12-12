// Vanilla JS - No libraries allowed
document.addEventListener('DOMContentLoaded', fetchBooks);

async function fetchBooks() {
  const booksListElement = document.getElementById('books-list');
  
  try {
    // Fetch all books from API
    const response = await fetch('/api/books');
    
    if (!response.ok) {
      throw new Error('Failed to fetch books');
    }
    
    const books = await response.json();
    
    // Clear loading message
    booksListElement.innerHTML = '';
    
    // Render books
    if (books.length === 0) {
      booksListElement.innerHTML = '<p>No books found</p>';
      return;
    }
    
    books.forEach(book => {
      const bookCard = document.createElement('div');
      bookCard.className = 'book-card';
      
      bookCard.innerHTML = `
        <h3 class="book-title">${escapeHtml(book.title)}</h3>
        <p class="book-author">by ${escapeHtml(book.author)}</p>
      `;
      
      booksListElement.appendChild(bookCard);
    });
  } catch (error) {
    booksListElement.innerHTML = `<p>Error: ${error.message}</p>`;
    console.error('Error fetching books:', error);
  }
}

// Helper function to prevent XSS
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}