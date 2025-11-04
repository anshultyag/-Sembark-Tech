import React from 'react';
import { useSelector } from 'react-redux';
import { ShoppingCartOutlined, DollarOutlined } from '@ant-design/icons';
import { selectTotalItems, selectTotalValue } from '../store/selectors';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  const totalItems = useSelector(selectTotalItems);
  const totalValue = useSelector(selectTotalValue);
  
  return (
    <footer className="footer">
      <div className="footer-item footer-items">
        <ShoppingCartOutlined /> Total Items: {totalItems}
      </div>
      <div className="footer-item footer-value">
        <DollarOutlined /> Total Value: ${totalValue.toFixed(2)}
      </div>
    </footer>
  );
};

export default Footer;