import apiService from '../services/apiService';

// Save user data and token to localStorage
const setAuth = (token, user) => {
  if (token) {
    localStorage.setItem('token', token);
  }
  if (user) {
    localStorage.setItem('user', JSON.stringify(user));
  }
};

// Remove user data and token from localStorage
const removeAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Check if user is authenticated
const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

// Get current user
const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Login user
const login = async (email, password) => {
  try {
    const { token, user } = await apiService.login({ email, password });
    setAuth(token, user);
    return { success: true, user };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Register user
const register = async (userData) => {
  try {
    const { token, user } = await apiService.register(userData);
    setAuth(token, user);
    return { success: true, user };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// Logout user
const logout = async () => {
  try {
    await apiService.logout();
    removeAuth();
    return { success: true };
  } catch (error) {
    removeAuth(); // Still remove auth even if API call fails
    return { success: true };
  }
};

export default {
  setAuth,
  removeAuth,
  isAuthenticated,
  getCurrentUser,
  login,
  register,
  logout
};
