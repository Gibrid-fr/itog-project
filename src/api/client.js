// Мок-каталог. В реальном проекте — fetch к DummyJSON.
const PRODUCTS = [
  { id: 1, title: "Наушники Sony", category: "audio", price: 8990, inStock: true, rating: 4.8, image: "/products/sony-headphones.webp", description: "Беспроводные наушники с шумоподавлением." },
  { id: 2, title: "Клавиатура Logitech", category: "peripherals", price: 5490, inStock: true, rating: 4.6, image: "/products/logitech-keyboard.webp", description: "Механическая клавиатура с подсветкой." },
  { id: 3, title: "Мышь Razer", category: "peripherals", price: 3290, inStock: false, rating: 4.4, image: "/products/razer-mouse.webp", description: "Игровая мышь 16000 DPI." },
  { id: 4, title: "Монитор Dell 27\"", category: "displays", price: 24990, inStock: true, rating: 4.9, image: "/products/dell-monitor.webp", description: "IPS-монитор 2K 165 Гц." },
  { id: 5, title: "Колонка JBL", category: "audio", price: 6790, inStock: true, rating: 4.5, image: "/products/jbl-speaker.webp", description: "Портативная Bluetooth-колонка." },
  { id: 6, title: "Веб-камера Logitech", category: "peripherals", price: 4990, inStock: true, rating: 4.3, image: "/products/logitech-webcam.webp", description: "Full HD 1080p." },
];

const delay = (ms, signal) =>
  new Promise((resolve, reject) => {
    signal?.throwIfAborted();
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", cancel);
      resolve();
    }, ms);
    function cancel() {
      clearTimeout(timer);
      reject(signal.reason);
    }
    signal?.addEventListener("abort", cancel, { once: true });
  });

export async function fetchProducts({ search = "", signal } = {}) {
  await delay(400, signal); // имитация сети
  const q = search.trim().toLowerCase();
  return PRODUCTS.filter((p) => p.title.toLowerCase().includes(q));
}

export async function fetchProductById(id, { signal } = {}) {
  await delay(300, signal);
  const product = PRODUCTS.find((p) => String(p.id) === String(id));
  if (!product) throw new Error("Товар не найден");
  return product;
}

export function getCategories() {
  return [...new Set(PRODUCTS.map((p) => p.category))];
}
