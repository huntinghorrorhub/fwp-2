// API configuration
export const API_BASE_URL = 'http://localhost:3000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  FORGOT_PASSWORD: '/auth/password/forgot',
  RESET_PASSWORD: '/auth/password/reset',
  ME: '/auth/me',
  UPDATE_PROFILE: '/auth/me/update',
  UPDATE_PASSWORD: '/auth/password/update',
  
  // Product endpoints
  PRODUCTS: '/products',
  PRODUCT: (id) => `/product/${id}`,
  REVIEW: '/review',
  REVIEWS: '/reviews',
  
  // Order endpoints
  ORDERS: '/orders',
  ORDER: (id) => `/order/${id}`,
  MY_ORDERS: '/orders/me',
  
  // Admin endpoints
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_PRODUCT: (id) => `/admin/product/${id}`,
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_ORDER: (id) => `/admin/order/${id}`,
  ADMIN_USERS: '/admin/users',
  ADMIN_USER: (id) => `/admin/user/${id}`
};

// Default headers for API requests
export const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};
