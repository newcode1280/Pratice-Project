import { useState, useEffect } from "react";
import product from "./productData";
import "./App.css";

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

  useEffect(() => {
    setTimeout(() => {
      const success = true;

      if (success) {
        setLoading(false);
      } else {
        setError(true);
        setLoading(false);
      }
    }, 1000);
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

    setCart([
      {
        color: selectedColor,
        quantity: quantity
      }
    ]);

    setQuantity(1);
    alert("Added to cart!");
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="page">
      <div className="card">
        {/* LEFT SIDE */}
        <div className="left">
          <img
            src={selectedImage}
            alt={product.name}
            className="mainImage"
          />

          <div className="thumbs">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`product ${i + 1}`}
                onClick={() => setSelectedImage(img)}
                className="thumb"
                style={{
                  border:
                    selectedImage === img
                      ? "2px solid black"
                      : "1px solid #ccc"
                }}
              />
            ))}
          </div>
        </div>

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

          <h3>Colors</h3>

          <div className="colors">
            {product.colors.map((color) => {
              const isOut = product.stock[color] === 0;

              return (
                <button
                  key={color}
                  onClick={() => {
                    if (!isOut) {
                      setSelectedColor(color);
                      setQuantity(1);
                    }
                  }}
                  disabled={isOut}
                  className="colorBtn"
                  style={{
                    backgroundColor:
                      selectedColor === color
                        ? "black"
                        : "white",
                    color:
                      selectedColor === color
                        ? "white"
                        : "black",
                    opacity: isOut ? 0.4 : 1
                  }}
                >
                  {color}
                </button>
              );
            })}
          </div>

          <p>{stockMessage}</p>

          <h3>Quantity</h3>

          <div className="qty">
            <button onClick={decreaseQty}>-</button>
            <span>{quantity}</span>
            <button onClick={increaseQty}>+</button>
          </div>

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

          <p style={{ marginTop: "10px" }}>
            Cart Items: {totalItems}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;