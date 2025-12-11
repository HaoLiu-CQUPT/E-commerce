import React from 'react';
import { Drawer, List, Button, InputNumber, Empty, Space, Popconfirm } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useStore } from '../../store/useStore';
import { formatPrice } from '../../utils';
import './CartDrawer.css';

const CartDrawer: React.FC = () => {
  const { cartVisible, cartItems, setCartVisible, removeFromCart, updateCartQuantity, clearCart, getCartTotal } = useStore();
  const total = getCartTotal();

  return (
    <Drawer
      title={
        <div className="cart-drawer-header">
          <ShoppingCartOutlined />
          <span>购物车 ({cartItems.length})</span>
        </div>
      }
      placement="right"
      onClose={() => setCartVisible(false)}
      open={cartVisible}
      width={400}
      footer={
        cartItems.length > 0 ? (
          <div className="cart-drawer-footer">
            <div className="cart-total">
              <span>总计：</span>
              <span className="total-price">{formatPrice(total)}</span>
            </div>
            <Space>
              <Popconfirm
                title="确定要清空购物车吗？"
                onConfirm={clearCart}
                okText="确定"
                cancelText="取消"
              >
                <Button danger>清空</Button>
              </Popconfirm>
              <Button type="primary" size="large" block>
                去结算
              </Button>
            </Space>
          </div>
        ) : null
      }
    >
      {cartItems.length === 0 ? (
        <Empty description="购物车是空的" />
      ) : (
        <List
          dataSource={cartItems}
          renderItem={(item) => (
            <List.Item className="cart-item">
              <div className="cart-item-content">
                <img src={item.image} alt={item.productName} className="cart-item-image" />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.productName}</div>
                  {item.spec && (
                    <div className="cart-item-spec">
                      {item.spec.name}：{item.spec.value}
                    </div>
                  )}
                  <div className="cart-item-price">{formatPrice(item.price)}</div>
                </div>
              </div>
              <div className="cart-item-actions">
                <InputNumber
                  min={1}
                  max={item.spec?.stock || 999}
                  value={item.quantity}
                  onChange={(value) => value && updateCartQuantity(item.id, value)}
                  size="small"
                />
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => removeFromCart(item.id)}
                />
              </div>
            </List.Item>
          )}
        />
      )}
    </Drawer>
  );
};

export default CartDrawer;


