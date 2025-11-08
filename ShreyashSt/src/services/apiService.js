import { API_BASE_URL, API_ENDPOINTS, getHeaders } from '../config/api';

class ApiService {
  // Generic request method
  async request(endpoint, method = 'GET', data = null) {
    const url = `${API_BASE_URL}${endpoint}`;
    const options = {
      method,
      headers: getHeaders(),
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, options);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Something went wrong');
      }

      return responseData;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth methods
  register(userData) {
    return this.request(API_ENDPOINTS.REGISTER, 'POST', userData);
  }

  login(credentials) {
    return this.request(API_ENDPOINTS.LOGIN, 'POST', credentials);
  }

  logout() {
    return this.request(API_ENDPOINTS.LOGOUT, 'GET');
  }

  getProfile() {
    return this.request(API_ENDPOINTS.ME, 'GET');
  }

  updateProfile(userData) {
    return this.request(API_ENDPOINTS.UPDATE_PROFILE, 'PUT', userData);
  }

  // Product methods
  getProducts(query = '') {
    const queryString = query ? `?${query}` : '';
    return this.request(`${API_ENDPOINTS.PRODUCTS}${queryString}`, 'GET');
  }

  getProduct(id) {
    return this.request(API_ENDPOINTS.PRODUCT(id), 'GET');
  }

  createProduct(productData) {
    return this.request(API_ENDPOINTS.ADMIN_PRODUCTS, 'POST', productData);
  }

  updateProduct(id, productData) {
    return this.request(API_ENDPOINTS.ADMIN_PRODUCT(id), 'PUT', productData);
  }

  deleteProduct(id) {
    return this.request(API_ENDPOINTS.ADMIN_PRODUCT(id), 'DELETE');
  }

  // Order methods
  createOrder(orderData) {
    return this.request(API_ENDPOINTS.ORDERS, 'POST', orderData);
  }

  getMyOrders() {
    return this.request(API_ENDPOINTS.MY_ORDERS, 'GET');
  }

  getOrder(id) {
    return this.request(API_ENDPOINTS.ORDER(id), 'GET');
  }

  // Review methods
  createReview(reviewData) {
    return this.request(API_ENDPOINTS.REVIEW, 'PUT', reviewData);
  }

  getProductReviews(productId) {
    return this.request(`${API_ENDPOINTS.REVIEWS}?id=${productId}`, 'GET');
  }
}

export default new ApiService();
