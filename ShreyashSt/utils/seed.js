const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Load env vars
dotenv.config({ path: './.env' });

// Connect to DB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Import data
const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: '123456',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: '123456',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: '123456',
  },
];

const products = [
  {
    name: 'Premium Gur Chana 500g',
    price: 199,
    description: 'Premium quality gur chana, rich in protein and fiber.',
    category: 'snacks',
    stock: 100,
    user: null, // Will be set after creating admin user
    image: '/images/gur-chana-1.jpg',
  },
  {
    name: 'Organic Gur Chana 1kg',
    price: 350,
    description: '100% organic gur chana, no preservatives added.',
    category: 'snacks',
    stock: 50,
    user: null, // Will be set after creating admin user
    image: '/images/gur-chana-2.jpg',
  },
  {
    name: 'Spicy Masala Gur Chana',
    price: 249,
    description: 'Spicy and tangy gur chana with special masala.',
    category: 'snacks',
    stock: 75,
    user: null, // Will be set after creating admin user
    image: '/images/gur-chana-3.jpg',
  },
];

// Import into DB
const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    // Create users
    const createdUsers = await User.create(users);
    
    // Get admin user
    const adminUser = createdUsers[0]._id;
    
    // Update products with admin user
    const sampleProducts = products.map((product) => {
      return { ...product, user: adminUser };
    });
    
    // Create products
    await Product.create(sampleProducts);

    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

// Destroy data
const destroyData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

// Handle command line arguments
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
