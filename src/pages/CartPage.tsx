import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { DeleteOutlined } from '@ant-design/icons';
import { selectCartItems, selectTotalItems, selectTotalValue } from '../store/selectors';
import { removeFromCart } from '../store/actions';
import '../styles/CartPage.css';

const CartPage: React.FC = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalItems = useSelector(selectTotalItems);
  const totalValue = useSelector(selectTotalValue);

  const handleRemoveFromCart = (productId: number) => {
    dispatch(removeFromCart(productId));
  };

  if (items.length === 0) {
    return (
      <div className="empty-cart-container">
        <h1 className="empty-cart-title">Your Cart is Empty</h1>
        <Link to="/" className="continue-shopping-link">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="cart-title">Shopping Cart</h1>

      <div className="cart-items-container">
        {items.map(item => (
          <div key={item.product.id} className="cart-item">
            <img
              src={item.product.image}
              alt={item.product.title}
              className="cart-item-image"
            />

            <div className="cart-item-info">
              <Link
                to={`/product/${item.product.id}/details`}
                className="cart-item-title-link"
              >
                <h3 className="cart-item-title">{item.product.title}</h3>
              </Link>
              <p className="cart-item-price">
                ${item.product.price.toFixed(2)} each
              </p>
              <p className="cart-item-quantity">
                Quantity: {item.quantity}
              </p>
              <p className="cart-item-subtotal">
                Subtotal: ${(item.product.price * item.quantity).toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => handleRemoveFromCart(item.product.id)}
              className="remove-button"
              data-testid={`remove-button-${item.product.id}`}
            >
              <DeleteOutlined /> Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span className="summary-label">Total Items:</span>
          <span className="summary-value">{totalItems}</span>
        </div>
        <div className="summary-row">
          <span className="summary-total-label">Total Value:</span>
          <span className="summary-total-value">${totalValue.toFixed(2)}</span>
        </div>
      </div>

      <div className="cart-actions">
        <Link to="/" className="continue-shopping-button">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
