import React from 'react';
import { Card, Rate, Tag, Space } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../types';
import { formatPrice, formatNumber } from '../../utils';
import { useStore } from '../../store/useStore';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const handleViewDetail = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card
      hoverable
      className="product-card"
      cover={
        <div className="product-image-wrapper">
          <img alt={product.name} src={product.image} />
          {discount > 0 && <Tag color="red" className="discount-tag">-{discount}%</Tag>}
          <div className="product-actions">
            <Space>
              <EyeOutlined onClick={handleViewDetail} />
              <ShoppingCartOutlined onClick={handleAddToCart} />
            </Space>
          </div>
        </div>
      }
      onClick={handleViewDetail}
    >
      <Card.Meta
        title={<div className="product-title">{product.name}</div>}
        description={
          <div className="product-info">
            <div className="product-price">
              <span className="current-price">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="original-price">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <div className="product-meta">
              <Rate disabled defaultValue={product.rating} allowHalf style={{ fontSize: 12 }} />
              <span className="sales">已售 {formatNumber(product.sales)}</span>
            </div>
            <Tag color="blue" className="category-tag">{product.category}</Tag>
          </div>
        }
      />
    </Card>
  );
};

export default ProductCard;


