import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { HomeOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { selectTotalItems } from '../store/selectors';
import '../styles/Navigation.css';

const Navigation: React.FC = () => {
  const totalItems = useSelector(selectTotalItems);

  return (
    <nav className="navigation">
      <Link to="/" className="navigation-logo">
        Sambard Store
      </Link>
      <div className="navigation-links">
        <Link to="/" className="navigation-link">
          <HomeOutlined /> Home
        </Link>
        <Link to="/cart" className="navigation-link">
          <ShoppingCartOutlined /> Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;