import apiService from './services/apiService';
import auth from './utils/auth';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize the application
  initApp();
  
  // Add event listeners for authentication
  setupAuthListeners();
  
  // Load products
  loadProducts();
  
  // Check if user is logged in
  checkAuthState();
});

// Initialize the application
function initApp() {
  // Update UI based on authentication state
  updateAuthUI();
  
  // Add any other initialization code here
}

// Set up authentication event listeners
function setupAuthListeners() {
  // Login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  // Registration form submission
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
  
  // Logout button
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
}

// Handle login
async function handleLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  try {
    const { success, user, message } = await auth.login(email, password);
    
    if (success) {
      // Show success message
      showNotification('Login successful!', 'success');
      // Update UI
      updateAuthUI();
      // Redirect or update the page
      window.location.href = '/profile.html';
    } else {
      showNotification(message || 'Login failed. Please try again.', 'error');
    }
  } catch (error) {
    console.error('Login error:', error);
    showNotification('An error occurred. Please try again later.', 'error');
  }
}

// Handle registration
async function handleRegister(e) {
  e.preventDefault();
  
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;
  
  if (password !== confirmPassword) {
    showNotification('Passwords do not match!', 'error');
    return;
  }
  
  try {
    const { success, user, message } = await auth.register({ name, email, password });
    
    if (success) {
      showNotification('Registration successful!', 'success');
      updateAuthUI();
      window.location.href = '/profile.html';
    } else {
      showNotification(message || 'Registration failed. Please try again.', 'error');
    }
  } catch (error) {
    console.error('Registration error:', error);
    showNotification('An error occurred. Please try again later.', 'error');
  }
}

// Handle logout
async function handleLogout() {
  try {
    await auth.logout();
    updateAuthUI();
    showNotification('You have been logged out.', 'success');
    window.location.href = '/';
  } catch (error) {
    console.error('Logout error:', error);
    showNotification('An error occurred while logging out.', 'error');
  }
}

// Check authentication state
function checkAuthState() {
  const isAuthenticated = auth.isAuthenticated();
  
  if (isAuthenticated) {
    const user = auth.getCurrentUser();
    console.log('User is logged in:', user);
    
    // Update UI for logged-in user
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
      userMenu.textContent = user.name;
    }
  }
}

// Update UI based on authentication state
function updateAuthUI() {
  const isLoggedIn = auth.isAuthenticated();
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const profileLink = document.getElementById('profileLink');
  const ordersLink = document.getElementById('ordersLink');
  
  if (loginBtn) loginBtn.style.display = isLoggedIn ? 'none' : 'block';
  if (registerBtn) registerBtn.style.display = isLoggedIn ? 'none' : 'block';
  if (logoutBtn) logoutBtn.style.display = isLoggedIn ? 'block' : 'none';
  if (profileLink) profileLink.style.display = isLoggedIn ? 'block' : 'none';
  if (ordersLink) ordersLink.style.display = isLoggedIn ? 'block' : 'none';
}

// Load products
async function loadProducts() {
  try {
    const { products } = await apiService.getProducts();
    
    // Render products to the page
    renderProducts(products);
  } catch (error) {
    console.error('Error loading products:', error);
    showNotification('Failed to load products. Please try again later.', 'error');
  }
}

// Render products to the page
function renderProducts(products) {
  const productsContainer = document.getElementById('productsContainer');
  
  if (!productsContainer) return;
  
  if (!products || products.length === 0) {
    productsContainer.innerHTML = '<p>No products found.</p>';
    return;
  }
  
  const productsHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.images[0]?.url || 'placeholder.jpg'}" alt="${product.name}">
      </div>
      <div class="product-details">
        <h3>${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <p class="product-description">${product.description.substring(0, 100)}...</p>
        <button class="add-to-cart" data-product-id="${product._id}">Add to Cart</button>
      </div>
    </div>
  `).join('');
  
  productsContainer.innerHTML = productsHTML;
  
  // Add event listeners to "Add to Cart" buttons
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', addToCart);
  });
}

// Add product to cart
async function addToCart(e) {
  if (!auth.isAuthenticated()) {
    showNotification('Please log in to add items to your cart.', 'warning');
    return;
  }
  
  const productId = e.target.dataset.productId;
  
  try {
    // Here you would typically add the item to the cart in your backend
    // For now, we'll just show a success message
    showNotification('Item added to cart!', 'success');
    
    // Update cart count in the UI
    updateCartCount(1);
  } catch (error) {
    console.error('Error adding to cart:', error);
    showNotification('Failed to add item to cart. Please try again.', 'error');
  }
}

// Update cart count in the UI
function updateCartCount(count) {
  const cartCount = document.getElementById('cartCount');
  if (cartCount) {
    const currentCount = parseInt(cartCount.textContent) || 0;
    cartCount.textContent = currentCount + count;
  }
}

// Show notification
function showNotification(message, type = 'info') {
  // You can implement a more sophisticated notification system
  alert(`${type.toUpperCase()}: ${message}`);
}

// Initialize the e-commerce functionality
export function initEcommerce() {
  // Any additional initialization code can go here
  console.log('E-commerce initialized');
}

// Initialize the e-commerce functionality when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initEcommerce);
