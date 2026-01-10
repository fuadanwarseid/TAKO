import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, Star, ArrowLeft, Plus, Minus } from "lucide-react";
import "./viewdetail.css";

const ViewDetail = ({ onAddToCart, products }) => {
  const { id } = useParams();
  
  const [selectedColors, setSelectedColors] = useState([]); // ✅ array for multiple colors
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    if (product) {
      // Preselect first size by default
      if (product.available_sizes?.length > 0) setSelectedSize(product.available_sizes[0]);
      // Clear colors initially
      setSelectedColors([]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container" style={{ padding: "100px 0", textAlign: "center" }}>
        <h2 className="detail-title">Searching for product...</h2>
        <Link to="/" className="back-link" style={{ justifyContent: "center" }}>
          <ArrowLeft size={20} /> Back to Shop
        </Link>
      </div>
    );
  }

  const imageUrl = product.image.startsWith("http") 
    ? product.image 
    : `http://127.0.0.1:8000${product.image}`;

  // Quantity handlers
  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  // Add to cart
  const handleAddClick = () => {
    if (selectedColors.length === 0) {
      alert("Please select at least one color");
      return;
    }

    onAddToCart({
      ...product,
      colors: selectedColors, // ✅ send array to cart
      size: selectedSize,
      quantity,
    });
  };

  // Toggle color selection
  const toggleColor = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter(c => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  return (
    <div className="view-detail-page">
      <div className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} /> Back to Shop
        </Link>

        <div className="product-detail-grid">
          <div className="product-image-section">
            <img src={imageUrl} alt={product.name} className="detail-image" />
          </div>

          <div className="product-info-section">
            <div className="detail-header">
              <span className="detail-tag">{product.tshirt_type || "Premium Wear"}</span>
              <h1 className="detail-title">{product.name}</h1>
            </div>

            <div className="price-rating">
              <span className="detail-price">${parseFloat(product.price).toFixed(2)}</span>
              <div className="detail-rating">
                <Star size={22} fill="#c9a96e" stroke="#c9a96e" />
                <span>5.0</span>
              </div>
            </div>

            {/* --- COLOR SELECTION --- */}
            <div className="selection-container">
              <div className="select-group">
                <label>Color</label>
                <div className="color-selector">
                  {product.available_colors?.map((color, idx) => (
                    <div
                      key={idx}
                      className={`color-box ${selectedColors.includes(color) ? "selected" : ""}`}
                      style={{ backgroundColor: color.toLowerCase() }}
                      onClick={() => toggleColor(color)}
                    >
                      {selectedColors.includes(color) && "✓"}
                    </div>
                  ))}
                </div>
              </div>

              <div className="select-group">
                <label>Size</label>
                <div className="custom-select-wrapper">
                  <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                    {product.available_sizes?.map((s, idx) => (
                      <option key={idx} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* --- QUANTITY SELECTION --- */}
            <div className="quantity-section">
              <label>Quantity</label>
              <div className="quantity-selector">
                <button onClick={decrementQty} className="qty-btn">
                  <Minus size={16} />
                </button>
                <span className="qty-number">{quantity}</span>
                <button onClick={incrementQty} className="qty-btn">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="detail-description-box">
              <h3>Product Details</h3>
              <p className="detail-description">{product.description}</p>
            </div>

            <button className="add-to-cart-detail" onClick={handleAddClick}>
              <ShoppingBag size={22} /> Add to Bag — ${(parseFloat(product.price) * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetail;
