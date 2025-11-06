import { cart, removeFromCart, calculateTotal } from './cart.js';

export function updateCartUI() {
  const cartItemsDiv = document.getElementById('cartItems');
  const cartTotalDiv = document.getElementById('cartTotal');

  cartItemsDiv.innerHTML = '';

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `<p>Your cart is empty</p>`;
  } else {
    cart.forEach((book, index) => {
      const itemDiv = document.createElement('div');
      itemDiv.classList.add('cart-item');
      itemDiv.innerHTML = `
        ${book.title} - ₹${book.price}
        <button data-index="${index}" class="remove-btn">Remove</button>
      `;
      cartItemsDiv.appendChild(itemDiv);
    });

    // Attach remove listeners
    cartItemsDiv.querySelectorAll('.remove-btn').forEach(button => {
      button.addEventListener('click', e => {
        const idx = parseInt(e.target.getAttribute('data-index'));
        removeFromCart(idx);
        updateCartUI();
      });
    });
  }

  cartTotalDiv.textContent = `Total: ₹${calculateTotal()}`;
}
