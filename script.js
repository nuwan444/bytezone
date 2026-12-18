const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let cart = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

document.querySelectorAll('.add').forEach(button => {
  button.addEventListener('click', () => {
    cart++;
    cartCount.textContent = cart;
    showToast(`${button.dataset.name} added to cart!`);
  });
});

document.getElementById('cartBtn').addEventListener('click', () => {
  showToast(cart ? `Demo cart: ${cart} item(s)` : 'Your cart is empty');
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.product').forEach(card => {
      card.style.display = filter === 'all' || card.dataset.category === filter ? '' : 'none';
    });
  });
});

document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked');
    button.textContent = button.classList.contains('liked') ? '♥' : '♡';
  });
});

document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
  document.getElementById('searchInput').focus();
});
document.getElementById('searchClose').addEventListener('click', () => {
  document.getElementById('searchBar').classList.remove('open');
});
document.getElementById('searchInput').addEventListener('input', event => {
  const query = event.target.value.toLowerCase().trim();
  document.querySelectorAll('.product').forEach(card => {
    card.style.display = card.dataset.name.toLowerCase().includes(query) ? '' : 'none';
  });
});

document.getElementById('menuBtn').addEventListener('click', () => {
  document.querySelector('nav').classList.toggle('open');
});

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  showToast('Thanks for subscribing! (Demo)');
  event.target.reset();
});
