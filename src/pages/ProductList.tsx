import React, { useEffect, useState, useCallback } from 'react';
import { Row, Col, Spin, message } from 'antd';
import { useStore } from '../store/useStore';
import { getProducts } from '../mock/products';
import FilterBar from '../components/common/FilterBar';
import ProductCard from '../components/business/ProductCard';
import Pagination from '../components/common/Pagination';
import { Product, FilterParams } from '../types';
import './ProductList.css';

const ProductList: React.FC = () => {
  const {
    filteredProducts,
    filters,
    loading,
    setFilteredProducts,
    setLoading,
    setFilters,
  } = useStore();

  const [categories, setCategories] = useState<string[]>([]);
  const [total, setTotal] = useState(0);

  // 获取分类列表
  useEffect(() => {
    const allProducts = Array.from({ length: 50 }, (_, i) => {
      const categories = ['手机', '电脑', '家电', '服装', '食品', '美妆', '运动', '图书'];
      return categories[i % categories.length];
    });
    const uniqueCategories = Array.from(new Set(allProducts));
    setCategories(uniqueCategories);
  }, []);

  // 加载商品数据
  const loadProducts = useCallback(async (currentFilters: FilterParams) => {
    setLoading(true);
    try {
      const result = await getProducts({
        category: currentFilters.category,
        minPrice: currentFilters.minPrice,
        maxPrice: currentFilters.maxPrice,
        sortBy: currentFilters.sortBy,
        page: currentFilters.page || 1,
        pageSize: currentFilters.pageSize || 12,
      });
      setFilteredProducts(result.products);
      setTotal(result.total);
    } catch (error) {
      message.error('加载商品失败');
    } finally {
      setLoading(false);
    }
  }, [setFilteredProducts, setLoading]);

  // 筛选条件变化时重新加载
  useEffect(() => {
    loadProducts(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.category, filters.minPrice, filters.maxPrice, filters.sortBy, filters.page, filters.pageSize]);

  const handleFilterChange = (newFilters: Partial<FilterParams>) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page: number, pageSize: number) => {
    setFilters({ page, pageSize });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="product-list-page">
      <div className="page-container">
        <FilterBar
          filters={filters}
          categories={categories}
          onFilterChange={handleFilterChange}
        />
        
        <Spin spinning={loading}>
          {filteredProducts.length === 0 && !loading ? (
            <div className="empty-state">
              <p>暂无商品</p>
            </div>
          ) : (
            <>
              <Row gutter={[16, 16]} className="product-grid">
                {filteredProducts.map((product) => (
                  <Col
                    key={product.id}
                    xs={24}
                    sm={12}
                    md={8}
                    lg={6}
                    xl={6}
                  >
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
              
              {total > 0 && (
                <Pagination
                  pagination={{
                    current: filters.page || 1,
                    pageSize: filters.pageSize || 12,
                    total,
                  }}
                  onChange={handlePageChange}
                />
              )}
            </>
          )}
        </Spin>
      </div>
    </div>
  );
};

export default ProductList;

