// 商品类型
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  category: string;
  categoryId: string;
  stock: number;
  sales: number;
  rating: number;
  specs?: ProductSpec[];
  selectedSpec?: ProductSpec;
}

// 商品规格
export interface ProductSpec {
  id: string;
  name: string;
  value: string;
  price?: number;
  stock: number;
}

// 筛选条件
export interface FilterParams {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price-asc' | 'price-desc' | 'sales-desc' | 'default';
  page?: number;
  pageSize?: number;
}

// 购物车商品
export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  image: string;
  price: number;
  quantity: number;
  spec?: ProductSpec;
}

// 分页信息
export interface PaginationInfo {
  current: number;
  pageSize: number;
  total: number;
}


