// src/App.jsx
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₱9900.99",
    description:
      "High-fidelity sound with noise-cancellation and a 20-hour battery life.",
    image: "https://placehold.co/400x300/3498db/ffffff?text=Headphones",
  },
  {
    id: 2,
    name: "Smartwatch Pro",
    price: "₱2490.50",
    description:
      "Track your fitness, get notifications, and stay connected on the go.",
    image: "https://placehold.co/400x300/2ecc71/ffffff?text=Smartwatch",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: "₱1200.00",
    description:
      "RGB backlit keyboard with tactile switches for a better typing experience.",
    image: "https://placehold.co/400x300/e74c3c/ffffff?text=Keyboard",
  },
  {
    id: 4,
    name: "4K Webcam",
    price: "₱7500.00",
    description:
      "Crystal clear video quality for streaming and video conferencing.",
    image: "https://placehold.co/400x300/f1c40f/ffffff?text=Webcam",
  },
  {
    id: 5,
    name: "Ergonomic Mouse",
    price: "₱4500.99",
    description:
      "Designed for comfort and precision, reducing strain during long use.",
    image: "https://placehold.co/400x300/9b59b6/ffffff?text=Mouse",
  },
  {
    id: 6,
    name: "Laptop Stand",
    price: "₱2900.99",
    description:
      "Adjustable aluminum stand to improve your posture and workspace.",
    image: "https://placehold.co/400x300/34495e/ffffff?text=Stand",
  },
];

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Our Awesome Products</h1>
      </header>
      <main className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
