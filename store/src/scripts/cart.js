const KEY = "llmstore-cart";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveCart(ids) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
  updateCount();
}

export function addToCart(id) {
  const cart = getCart();
  if (!cart.includes(id)) saveCart([...cart, id]);
}

export function removeFromCart(id) {
  saveCart(getCart().filter((x) => x !== id));
}

export function updateCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = getCart().length;
}