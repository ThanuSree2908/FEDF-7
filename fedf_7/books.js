import { books } from './data.js';
import { addToCart } from './cart.js';
import { updateCartUI } from './ui.js';

export function displayBooks() {
  const bookList = document.getElementById('bookList');
  bookList.innerHTML = ''; // Clear previous

  books.forEach((book, index) => {
    const bookDiv = document.createElement('div');
    bookDiv.classList.add('book');
    bookDiv.innerHTML = `
      <h3>${book.title}</h3>
      <p>by ${book.author}</p>
      <p>₹${book.price}</p>
      ${
        book.availability === 'in stock'
          ? `<button data-index="${index}">Add to Cart</button>`
          : `<span style="color: red;">Out of Stock</span>`
      }
    `;
    bookList.appendChild(bookDiv);
  });

  // Add event listeners for Add to Cart buttons
  bookList.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', e => {
      const idx = parseInt(e.target.getAttribute('data-index'));
      addToCart(books[idx]);
      updateCartUI();
    });
  });
}
