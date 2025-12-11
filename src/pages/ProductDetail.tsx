import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Spin, Button, Image, Rate, Tag, Space, InputNumber, message, Breadcrumb } from 'antd';
import { ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useStore } from '../store/useStore';
import { getProductDetail } from '../mock/products';
import { Product, ProductSpec } from '../types';
import SpecSelector from '../components/business/SpecSelector';
import { formatPrice, formatNumber } from '../utils';
import './ProductDetail.css';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useStore();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  useEffect(() => {
    if (product) {
      setSelectedImages(product.images || [product.image]);
    }
  }, [product]);

  const loadProduct = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await getProductDetail(id);
      if (data) {
        setProduct(data);
      } else {
        message.error('商品不存在');
        navigate('/');
      }
    } catch (error) {
      message.error('加载商品详情失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSpecChange = (spec: ProductSpec) => {
    if (product) {
      setProduct({ ...product, selectedSpec: spec, price: spec.price || product.price });
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    const spec = product.selectedSpec || product.specs?.[0];
    if (spec && spec.stock < quantity) {
      message.warning('库存不足');
      return;
    }
    
    addToCart(product, quantity);
    message.success('已添加到购物车');
  };

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="loading-container">
          <Spin size="large" />
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const mainImage = selectedImages[0] || product.image;
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  const stock = product.selectedSpec?.stock || product.stock;

  return (
    <div className="product-detail-page">
      <div className="page-container">
        <Breadcrumb
          items={[
            { title: <a onClick={() => navigate('/')}>首页</a> },
            { title: product.category },
            { title: product.name },
          ]}
          style={{ marginBottom: 16 }}
        />
        
        <Button
          type="link"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          style={{ marginBottom: 16 }}
        >
          返回
        </Button>

        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <div className="product-images">
              <div className="main-image">
                <Image src={mainImage} alt={product.name} preview={{ mask: '预览' }} />
                {discount > 0 && (
                  <Tag color="red" className="discount-badge">-{discount}%</Tag>
                )}
              </div>
              {product.images && product.images.length > 1 && (
                <div className="thumbnail-list">
                  {product.images.map((img, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${selectedImages[0] === img ? 'active' : ''}`}
                      onClick={() => setSelectedImages([img, ...product.images!.filter(i => i !== img)])}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Col>

          <Col xs={24} md={12}>
            <div className="product-info">
              <h1 className="product-name">{product.name}</h1>
              
              <div className="product-meta">
                <Space>
                  <Rate disabled defaultValue={product.rating} allowHalf />
                  <span className="rating-text">{product.rating}</span>
                  <span className="divider">|</span>
                  <span className="sales">已售 {formatNumber(product.sales)}</span>
                  <span className="divider">|</span>
                  <Tag color="blue">{product.category}</Tag>
                </Space>
              </div>

              <div className="product-price-section">
                <div className="price-row">
                  <span className="current-price">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="original-price">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
              </div>

              <SpecSelector product={product} onSpecChange={handleSpecChange} />

              <div className="product-stock">
                <span>库存：</span>
                <span className={stock > 0 ? 'stock-available' : 'stock-unavailable'}>
                  {stock > 0 ? `${stock} 件` : '缺货'}
                </span>
              </div>

              <div className="product-quantity">
                <span>数量：</span>
                <InputNumber
                  min={1}
                  max={stock}
                  value={quantity}
                  onChange={(value) => value && setQuantity(value)}
                />
              </div>

              <div className="product-actions">
                <Space size="large">
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined />}
                    onClick={handleAddToCart}
                    disabled={stock <= 0}
                  >
                    加入购物车
                  </Button>
                  <Button size="large" disabled={stock <= 0}>
                    立即购买
                  </Button>
                </Space>
              </div>

              <div className="product-description">
                <h3>商品描述</h3>
                <p>{product.description}</p>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ProductDetail;


