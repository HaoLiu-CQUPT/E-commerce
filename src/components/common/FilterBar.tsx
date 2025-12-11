import React, { useState, useEffect } from 'react';
import { Row, Col, Select, InputNumber, Button, Space } from 'antd';
import { FilterParams } from '../../types';
import './FilterBar.css';

const { Option } = Select;

interface FilterBarProps {
  filters: FilterParams;
  categories: string[];
  onFilterChange: (filters: Partial<FilterParams>) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, categories, onFilterChange }) => {
  const [minPrice, setMinPrice] = useState<number | null>(filters.minPrice || null);
  const [maxPrice, setMaxPrice] = useState<number | null>(filters.maxPrice || null);

  useEffect(() => {
    setMinPrice(filters.minPrice || null);
    setMaxPrice(filters.maxPrice || null);
  }, [filters.minPrice, filters.maxPrice]);

  const handleCategoryChange = (value: string) => {
    onFilterChange({ category: value || undefined, page: 1 });
  };

  const handleSortChange = (value: string) => {
    onFilterChange({ sortBy: value as FilterParams['sortBy'], page: 1 });
  };

  const handlePriceFilter = () => {
    onFilterChange({
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
      page: 1,
    });
  };

  const handleReset = () => {
    setMinPrice(null);
    setMaxPrice(null);
    onFilterChange({
      category: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: 'default',
      page: 1,
    });
  };

  return (
    <div className="filter-bar">
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={12} md={6}>
          <div className="filter-item">
            <label>分类：</label>
            <Select
              placeholder="全部分类"
              value={filters.category}
              onChange={handleCategoryChange}
              allowClear
              style={{ width: '100%' }}
            >
              {categories.map((cat) => (
                <Option key={cat} value={cat}>
                  {cat}
                </Option>
              ))}
            </Select>
          </div>
        </Col>
        
        <Col xs={24} sm={12} md={6}>
          <div className="filter-item">
            <label>价格：</label>
            <Space.Compact style={{ width: '100%' }}>
              <InputNumber
                placeholder="最低价"
                value={minPrice}
                onChange={(value) => setMinPrice(value)}
                min={0}
                style={{ width: '50%' }}
              />
              <InputNumber
                placeholder="最高价"
                value={maxPrice}
                onChange={(value) => setMaxPrice(value)}
                min={0}
                style={{ width: '50%' }}
              />
            </Space.Compact>
          </div>
        </Col>
        
        <Col xs={24} sm={12} md={6}>
          <div className="filter-item">
            <label>排序：</label>
            <Select
              value={filters.sortBy || 'default'}
              onChange={handleSortChange}
              style={{ width: '100%' }}
            >
              <Option value="default">默认排序</Option>
              <Option value="price-asc">价格从低到高</Option>
              <Option value="price-desc">价格从高到低</Option>
              <Option value="sales-desc">销量从高到低</Option>
            </Select>
          </div>
        </Col>
        
        <Col xs={24} sm={12} md={6}>
          <Space>
            <Button type="primary" onClick={handlePriceFilter}>
              筛选
            </Button>
            <Button onClick={handleReset}>重置</Button>
          </Space>
        </Col>
      </Row>
    </div>
  );
};

export default FilterBar;


