import React, { useState, useEffect } from 'react';
import { Space, Button, Tag, message } from 'antd';
import { Product, ProductSpec } from '../../types';
import { formatPrice } from '../../utils';
import './SpecSelector.css';

interface SpecSelectorProps {
  product: Product;
  onSpecChange: (spec: ProductSpec) => void;
}

const SpecSelector: React.FC<SpecSelectorProps> = ({ product, onSpecChange }) => {
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product.selectedSpec) {
      const specs: Record<string, string> = {};
      product.specs?.forEach((spec) => {
        if (spec.name === product.selectedSpec?.name) {
          specs[spec.name] = spec.value;
        }
      });
      setSelectedSpecs(specs);
    }
  }, [product]);

  if (!product.specs || product.specs.length === 0) {
    return null;
  }

  // 按规格名称分组
  const specGroups = product.specs.reduce((acc, spec) => {
    if (!acc[spec.name]) {
      acc[spec.name] = [];
    }
    acc[spec.name].push(spec);
    return acc;
  }, {} as Record<string, ProductSpec[]>);

  const handleSpecSelect = (specName: string, specValue: string) => {
    const newSelectedSpecs = { ...selectedSpecs, [specName]: specValue };
    setSelectedSpecs(newSelectedSpecs);

    // 找到选中的规格组合
    const selectedSpec = product.specs?.find(
      (spec) =>
        spec.name === specName &&
        spec.value === specValue &&
        Object.keys(newSelectedSpecs).every(
          (key) => key === specName || newSelectedSpecs[key] === spec.value
        )
    );

    if (selectedSpec) {
      if (selectedSpec.stock <= 0) {
        message.warning('该规格暂无库存');
        return;
      }
      onSpecChange(selectedSpec);
    }
  };

  const getCurrentPrice = () => {
    const selectedSpec = product.specs?.find((spec) => {
      return Object.keys(selectedSpecs).every(
        (key) => selectedSpecs[key] === spec.value || spec.name === key
      );
    });
    return selectedSpec?.price || product.price;
  };

  return (
    <div className="spec-selector">
      {Object.entries(specGroups).map(([specName, specs]) => (
        <div key={specName} className="spec-group">
          <div className="spec-label">{specName}：</div>
          <Space wrap>
            {specs.map((spec) => {
              const isSelected = selectedSpecs[specName] === spec.value;
              const isDisabled = spec.stock <= 0;
              
              return (
                <Button
                  key={spec.id}
                  type={isSelected ? 'primary' : 'default'}
                  disabled={isDisabled}
                  onClick={() => handleSpecSelect(specName, spec.value)}
                  className="spec-button"
                >
                  {spec.value}
                  {spec.price && spec.price !== product.price && (
                    <span className="spec-price">(+{formatPrice(spec.price - product.price)})</span>
                  )}
                  {isDisabled && <Tag color="red" className="stock-tag">缺货</Tag>}
                </Button>
              );
            })}
          </Space>
        </div>
      ))}
      <div className="spec-price-display">
        <span className="price-label">当前价格：</span>
        <span className="price-value">{formatPrice(getCurrentPrice())}</span>
      </div>
    </div>
  );
};

export default SpecSelector;


