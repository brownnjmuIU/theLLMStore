const KEY = "llmstore-cart";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveCart(entries) {
  try {
    localStorage.setItem(KEY, JSON.stringify(entries));
  } catch {}
  updateCount();
}

export function parseEntry(entry) {
  const [id, tier] = entry.split("|");
  return { id, tier };
}

export function addToCart(id, tier) {
  const others = getCart().filter((e) => parseEntry(e).id !== id);
  saveCart([...others, tier ? `${id}|${tier}` : id]);
}

export function removeFromCart(id) {
  saveCart(getCart().filter((e) => parseEntry(e).id !== id));
}

export function getCartItems(products) {
  return getCart()
    .map((entry) => {
      const { id, tier } = parseEntry(entry);
      const product = products.find((p) => p.id === id);
      return product ? { ...product, tier } : null;
    })
    .filter(Boolean);
}

export function updateCount() {
  const el = document.getElementById("cart-count");
  if (el) el.textContent = getCart().length;
}