import React, { useState, useEffect } from 'react';
import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import './product-list.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/v1/products/", {
          signal: controller.signal
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error("Fetch error:", err);
          setError("Failed to load products. Please try again later.");
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  // Helper function to safely get image URL
  const getImageUrl = (image) => {
    if (!image) return '/placeholder.jpg'; // Put a placeholder image in public/ folder
    if (typeof image === 'string' && image.startsWith('http')) return image;
    return `http://127.0.0.1:8000${image}`;
  };

  if (loading) return <div className="loading-state">Loading Collection...</div>;
  if (error) return <div className="error-state">{error}</div>;

  return (
    <section className="luxury-collection">
      <div className="container">
        <h2 className="collection-title">Client Satisfied Products</h2>
        <div className="products-grid">
          {products.length === 0 ? (
            <p className="no-products">No products available at the moment.</p>
          ) : (
            products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img
                    src={getImageUrl(product.image)}
                    alt={product.name || "Product"}
                    className="product-image"
                    onError={(e) => {
                      e.target.src = '/placeholder.jpg'; // Fallback if image fails to load
                    }}
                  />
                  <button className="wishlist-btn" aria-label="Add to wishlist">
                    <Heart size={22} />
                  </button>
                </div>

                <div className="product-content">
                  <h3 className="product-name">
                    {product.name || "Unnamed Product"}
                  </h3>
                  <div className="rating">
                    <Star size={18} fill="#c9a96e" stroke="#c9a96e" />
                    <span>{product.rating || "5.0"}</span>
                  </div>
                  <p className="product-price">
                    ${product.price ? parseFloat(product.price).toFixed(2) : "0.00"}
                  </p>
                  <Link to={`/product/${product.id}`} className="view-details-btn">
                    View Details
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductList;