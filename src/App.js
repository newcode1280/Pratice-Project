import { useState, useEffect, useRef } from "react";
import product from "./productData";
import "./App.css";
import Gallery from "./components/Gallery";
import ColorPicker from "./components/ColorPicker";
import QuantityPicker from "./components/QuantityPicker";

function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]
  );

  const [selectedImage, setSelectedImage] = useState(
    product.images[0]
  );

  const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState([]);
  const [cartMessage, setCartMessage] = useState("");
  const messageTimeoutRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      const success = Math.random() > 0.2;

      if (success) {
        setLoading(false);
      } else {
        setError(true);
        setLoading(false);
      }
    }, 1000);
  }, []);

  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  if (loading) {
    return <h2 className="loading">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="error">Failed to load product</h2>;
  }

  const stockCount = product.stock[selectedColor];

  let stockMessage;
  if (stockCount === 0) {
    stockMessage = "Out of stock";
  } else if (stockCount <= 4) {
    stockMessage = `Only ${stockCount} left`;
  } else {
    stockMessage = "In stock";
  }

  const increaseQty = () => {
    if (quantity < stockCount) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (stockCount === 0) return;

    setCart(prevCart => [
      ...prevCart,
      {
        color: selectedColor,
        quantity: quantity
      }
    ]);

    setQuantity(1);
    setCartMessage(
      `Added ${quantity} ${selectedColor} ${quantity === 1 ? "item" : "items"} to cart.`
    );

    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
    }

    messageTimeoutRef.current = setTimeout(() => {
      setCartMessage("");
      messageTimeoutRef.current = null;
    }, 3000);
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="page">
      <div className="card">
        {/* LEFT SIDE */}
        <Gallery
  selectedImage={selectedImage}
  setSelectedImage={setSelectedImage}
  images={product.images}
  productName={product.name}
/>

        {/* RIGHT SIDE */}
        <div className="right">
          <h1>{product.name}</h1>

          <h2>
            ${(product.price / 100).toFixed(2)}
          </h2>

          <p>
            ⭐ {product.rating} ({product.reviewCount} reviews)
          </p>

          <p>{product.description}</p>

          <h3>Details</h3>
          <ul>
            {product.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>

          <h3>colooor</h3>

        <ColorPicker
  colors={product.colors}
  stock={product.stock}
  selectedColor={selectedColor}
  setSelectedColor={setSelectedColor}
  setQuantity={setQuantity}
/>

          <p>{stockMessage}</p>

          <h3>Quantity</h3>

          <QuantityPicker
  quantity={quantity}
  increaseQty={increaseQty}
  decreaseQty={decreaseQty}
/>

          <button
            onClick={handleAddToCart}
            disabled={stockCount === 0}
            className="cartBtn"
            style={{
              backgroundColor:
                stockCount === 0 ? "gray" : "black"
            }}
          >
            {stockCount === 0
              ? "Out of Stock"
              : "Add to Cart"}
          </button>

          <p style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
            Cart Items: {totalItems}
            {cartMessage && (
              <span className="cartBadge">{cartMessage}</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;