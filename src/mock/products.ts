import Mock from 'mockjs';
import { Product } from '../types';

// 全局产品缓存，确保同一 ID 返回相同数据
let cachedProducts: Product[] | null = null;

// 生成商品数据
export const generateProducts = (count: number = 50): Product[] => {
  if (cachedProducts) {
    return cachedProducts;
  }
  const categories = ['手机', '电脑', '家电', '服装', '食品', '美妆', '运动', '图书'];
  const brands = ['Apple', '华为', '小米', '三星', '联想', '戴尔', '美的', '格力'];
  
  return Array.from({ length: count }, (_, index) => {
    const category = categories[index % categories.length];
    const brand = brands[index % brands.length];
    const basePrice = Mock.Random.integer(100, 5000);
    
    // 生成规格
    const specs = [
      {
        id: 'spec-1',
        name: '颜色',
        value: Mock.Random.pick(['黑色', '白色', '蓝色', '红色', '金色']),
        price: basePrice,
        stock: Mock.Random.integer(10, 100),
      },
      {
        id: 'spec-2',
        name: '内存',
        value: Mock.Random.pick(['64GB', '128GB', '256GB', '512GB']),
        price: basePrice + Mock.Random.integer(0, 500),
        stock: Mock.Random.integer(10, 100),
      },
    ];
    
    return {
      id: `product-${index + 1}`,
      name: `${brand} ${category} ${Mock.Random.word(3, 8)}`,
      price: basePrice,
      originalPrice: basePrice + Mock.Random.integer(100, 500),
      image: `https://picsum.photos/400/400?random=${index + 1}`,
      images: Array.from({ length: 4 }, (_, i) => 
        `https://picsum.photos/400/400?random=${index + 1}-${i}`
      ),
      description: Mock.Random.paragraph(2, 4),
      category,
      categoryId: `cat-${index % categories.length + 1}`,
      stock: Mock.Random.integer(10, 200),
      sales: Mock.Random.integer(100, 10000),
      rating: Mock.Random.float(3.5, 5.0, 1, 1),
      specs,
      selectedSpec: specs[0],
    };
  });
  
  cachedProducts = products;
  return products;
};

// 模拟 API 延迟
export const mockApiDelay = (ms: number = 500) => 
  new Promise((resolve) => setTimeout(resolve, ms));

// 获取商品列表（带筛选和排序）
export const getProducts = async (
  filters: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    page?: number;
    pageSize?: number;
  }
): Promise<{ products: Product[]; total: number }> => {
  await mockApiDelay(300);
  
  // 创建副本以避免修改缓存
  let allProducts = generateProducts(50).map(p => ({ ...p }));
  
  // 分类筛选
  if (filters.category) {
    allProducts = allProducts.filter((p) => p.category === filters.category);
  }
  
  // 价格筛选
  if (filters.minPrice !== undefined) {
    allProducts = allProducts.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    allProducts = allProducts.filter((p) => p.price <= filters.maxPrice!);
  }
  
  // 排序
  if (filters.sortBy === 'price-asc') {
    allProducts.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === 'price-desc') {
    allProducts.sort((a, b) => b.price - a.price);
  } else if (filters.sortBy === 'sales-desc') {
    allProducts.sort((a, b) => b.sales - a.sales);
  }
  
  const total = allProducts.length;
  const page = filters.page || 1;
  const pageSize = filters.pageSize || 12;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  
  return {
    products: allProducts.slice(start, end),
    total,
  };
};

// 获取商品详情
export const getProductDetail = async (id: string): Promise<Product | null> => {
  await mockApiDelay(200);
  const products = generateProducts(50);
  const product = products.find((p) => p.id === id);
  return product ? { ...product } : null;
};

