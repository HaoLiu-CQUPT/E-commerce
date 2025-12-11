import React from 'react';
import { Layout, Badge, Button } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import './Navbar.css';

const { Header } = Layout;

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { setCartVisible, getCartCount } = useStore();
  const cartCount = getCartCount();

  return (
    <Header className="navbar">
      <div className="navbar-content">
        <div className="navbar-logo" onClick={() => navigate('/')}>
          电商平台
        </div>
        <div className="navbar-actions">
          <Badge count={cartCount} showZero>
            <Button
              type="text"
              icon={<ShoppingCartOutlined />}
              onClick={() => setCartVisible(true)}
              className="cart-button"
            >
              购物车
            </Button>
          </Badge>
        </div>
      </div>
    </Header>
  );
};

export default Navbar;


