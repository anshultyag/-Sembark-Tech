import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeftOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { AppDispatch } from "../store";
import {
  selectCurrentProduct,
  selectProductLoading,
  selectProductError,
} from "../store/selectors/productsSelectors";
import { fetchProductById } from "../store/slices/productsSlice";
import { addToCart } from "../store/actions";
import "../styles/ProductDetailPage.css";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const product = useSelector(selectCurrentProduct);
  const loading = useSelector(selectProductLoading);
  const error = useSelector(selectProductError);

  useEffect(() => {
    if (!id) {
      return;
    }

    const productId = parseInt(id);
    if (isNaN(productId)) {
      return;
    }

    dispatch(fetchProductById(productId));
  }, [id, dispatch]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };

  if (loading) {
    return <div className="loading-container">Loading product details...</div>;
  }

  if (error || !product) {
    return (
      <div className="error-container">
        <p className="error-text">{error || "Product not found"}</p>
        <Link to="/" className="error-link">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <Link to="/" className="back-link">
        <ArrowLeftOutlined /> Back to Home
      </Link>

      <div className="product-detail-container">
        <div className="product-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.title}</h1>

          <div className="price-container">
            <span className="price">${product.price.toFixed(2)}</span>
          </div>

          <div className="product-meta">
            <span className="category-badge">
              {product.category.charAt(0).toUpperCase() +
                product.category.slice(1)}
            </span>
            <span className="rating-text">
              Rating: {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          <div className="description-section">
            <h2 className="description-title">Description</h2>
            <p className="description-text">{product.description}</p>
          </div>

          <button
            onClick={handleAddToCart}
            className="add-to-cart-button"
            data-testid="add-to-cart-button"
          >
            <ShoppingCartOutlined /> Add to MyCart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
