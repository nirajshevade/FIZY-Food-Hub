const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const CartItem = require('./models/Cart');

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is not set');
  process.exit(1);
}

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

// Helper function to generate random date within last 6 months
const randomDate = () => {
  const start = new Date();
  start.setMonth(start.getMonth() - 6);
  const end = new Date();
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

// Helper function to get random element from array
const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Dummy data for Users (20 records)
const usersData = [
  { fullName: 'John Smith', email: 'john.smith@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Emily Johnson', email: 'emily.johnson@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Michael Brown', email: 'michael.brown@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Sarah Davis', email: 'sarah.davis@email.com', password: 'password123', role: 'customer' },
  { fullName: 'David Wilson', email: 'david.wilson@email.com', password: 'password123', role: 'admin' },
  { fullName: 'Lisa Anderson', email: 'lisa.anderson@email.com', password: 'password123', role: 'customer' },
  { fullName: 'James Taylor', email: 'james.taylor@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Jessica Martinez', email: 'jessica.martinez@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Robert Garcia', email: 'robert.garcia@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Amanda Rodriguez', email: 'amanda.rodriguez@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Christopher Lee', email: 'christopher.lee@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Ashley White', email: 'ashley.white@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Matthew Harris', email: 'matthew.harris@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Lauren Clark', email: 'lauren.clark@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Daniel Lewis', email: 'daniel.lewis@email.com', password: 'password123', role: 'admin' },
  { fullName: 'Stephanie Robinson', email: 'stephanie.robinson@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Kevin Walker', email: 'kevin.walker@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Rachel Hall', email: 'rachel.hall@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Brian Allen', email: 'brian.allen@email.com', password: 'password123', role: 'customer' },
  { fullName: 'Nicole Young', email: 'nicole.young@email.com', password: 'password123', role: 'customer' }
];


// Dummy data for Restaurants (20 records)
const restaurantsData = [
  {
    name: 'Pizza Palace',
    description: 'Authentic Italian pizzas with fresh ingredients',
    image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    cuisine: 'Italian',
    rating: 4.5,
    delivery_time: '25-35 mins',
    min_order: 15,
    is_open: true
  },
  {
    name: 'Burger Barn',
    description: 'Juicy burgers and crispy fries',
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    cuisine: 'American',
    rating: 4.2,
    delivery_time: '20-30 mins',
    min_order: 10,
    is_open: true
  },
  {
    name: 'Sushi Zen',
    description: 'Fresh sushi and Japanese delicacies',
    image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
    cuisine: 'Japanese',
    rating: 4.8,
    delivery_time: '30-40 mins',
    min_order: 25,
    is_open: true
  },
  {
    name: 'Taco Fiesta',
    description: 'Authentic Mexican tacos and burritos',
    image_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
    cuisine: 'Mexican',
    rating: 4.3,
    delivery_time: '15-25 mins',
    min_order: 12,
    is_open: true
  },
  {
    name: 'Dragon Garden',
    description: 'Traditional Chinese cuisine with modern twist',
    image_url: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80',
    cuisine: 'Chinese',
    rating: 4.4,
    delivery_time: '25-35 mins',
    min_order: 20,
    is_open: true
  },
  {
    name: 'Curry House',
    description: 'Spicy Indian curries and tandoor specialties',
    image_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
    cuisine: 'Indian',
    rating: 4.6,
    delivery_time: '30-40 mins',
    min_order: 18,
    is_open: true
  },
  {
    name: 'Mediterranean Delight',
    description: 'Fresh Mediterranean flavors and healthy options',
    image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    cuisine: 'Mediterranean',
    rating: 4.7,
    delivery_time: '20-30 mins',
    min_order: 16,
    is_open: true
  },
  {
    name: 'BBQ Junction',
    description: 'Smoky barbecue ribs and grilled meats',
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
    cuisine: 'BBQ',
    rating: 4.1,
    delivery_time: '35-45 mins',
    min_order: 22,
    is_open: true
  },
  {
    name: 'Pasta Paradise',
    description: 'Homemade pasta with authentic Italian sauces',
    image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
    cuisine: 'Italian',
    rating: 4.5,
    delivery_time: '25-35 mins',
    min_order: 14,
    is_open: true
  },
  {
    name: 'Thai Spice',
    description: 'Authentic Thai cuisine with bold flavors',
    image_url: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80',
    cuisine: 'Thai',
    rating: 4.4,
    delivery_time: '25-35 mins',
    min_order: 17,
    is_open: true
  },
  {
    name: 'Breakfast Club',
    description: 'All-day breakfast and brunch favorites',
    image_url: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80',
    cuisine: 'American',
    rating: 4.0,
    delivery_time: '15-25 mins',
    min_order: 8,
    is_open: true
  },
  {
    name: 'Salad Station',
    description: 'Fresh salads and healthy bowls',
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    cuisine: 'Healthy',
    rating: 4.2,
    delivery_time: '10-20 mins',
    min_order: 12,
    is_open: true
  },
  {
    name: 'Ramen Republic',
    description: 'Authentic Japanese ramen and noodle soups',
    image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80',
    cuisine: 'Japanese',
    rating: 4.6,
    delivery_time: '20-30 mins',
    min_order: 15,
    is_open: true
  },
  {
    name: 'Steakhouse Supreme',
    description: 'Premium steaks and fine dining experience',
    image_url: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80',
    cuisine: 'Steakhouse',
    rating: 4.9,
    delivery_time: '40-50 mins',
    min_order: 35,
    is_open: true
  },
  {
    name: 'Sandwich Spot',
    description: 'Gourmet sandwiches and wraps',
    image_url: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80',
    cuisine: 'Deli',
    rating: 3.9,
    delivery_time: '10-20 mins',
    min_order: 8,
    is_open: true
  },
  {
    name: 'Korean Kitchen',
    description: 'Traditional Korean BBQ and kimchi',
    image_url: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80',
    cuisine: 'Korean',
    rating: 4.5,
    delivery_time: '25-35 mins',
    min_order: 20,
    is_open: true
  },
  {
    name: 'Dessert Dreams',
    description: 'Decadent desserts and sweet treats',
    image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    cuisine: 'Dessert',
    rating: 4.3,
    delivery_time: '15-25 mins',
    min_order: 10,
    is_open: true
  },
  {
    name: 'Seafood Sanctuary',
    description: 'Fresh seafood and ocean delicacies',
    image_url: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800&q=80',
    cuisine: 'Seafood',
    rating: 4.7,
    delivery_time: '30-40 mins',
    min_order: 28,
    is_open: true
  },
  {
    name: 'Vegan Valley',
    description: 'Plant-based cuisine and vegan options',
    image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
    cuisine: 'Vegan',
    rating: 4.1,
    delivery_time: '20-30 mins',
    min_order: 15,
    is_open: true
  },
  {
    name: 'Coffee Corner',
    description: 'Specialty coffee and light bites',
    image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    cuisine: 'Cafe',
    rating: 4.0,
    delivery_time: '5-15 mins',
    min_order: 5,
    is_open: false
  }
];

// Function to create menu items for each restaurant
const createMenuItems = (restaurants) => {
  const menuItems = [];
  const categories = ['Appetizer', 'Main Course', 'Dessert', 'Beverage', 'Side Dish'];
  
  // Sample menu items by cuisine type with images
  const menusByCategory = {
    Italian: [
      { name: 'Margherita Pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&q=80' },
      { name: 'Pepperoni Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&q=80' },
      { name: 'Spaghetti Carbonara', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80' },
      { name: 'Lasagna', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&q=80' },
      { name: 'Caesar Salad', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&q=80' },
      { name: 'Tiramisu', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80' },
      { name: 'Garlic Bread', image: 'https://images.unsplash.com/photo-1619985632461-f33748ef8d3d?w=600&q=80' },
      { name: 'Bruschetta', image: 'https://images.unsplash.com/photo-1572441713132-51c75654db73?w=600&q=80' },
      { name: 'Fettuccine Alfredo', image: 'https://images.unsplash.com/photo-1563379091339-03246963d7d3?w=600&q=80' },
      { name: 'Minestrone Soup', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80' }
    ],
    American: [
      { name: 'Classic Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80' },
      { name: 'Cheese Burger', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80' },
      { name: 'French Fries', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600&q=80' },
      { name: 'Chicken Wings', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80' },
      { name: 'Caesar Wrap', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80' },
      { name: 'Apple Pie', image: 'https://images.unsplash.com/photo-1535920527002-b35e96722de4?w=600&q=80' },
      { name: 'Onion Rings', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&q=80' },
      { name: 'Milkshake', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80' },
      { name: 'BBQ Ribs', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80' },
      { name: 'Club Sandwich', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&q=80' }
    ],
    Japanese: [
      { name: 'California Roll', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80' },
      { name: 'Salmon Sashimi', image: 'https://images.unsplash.com/photo-1563612198-e1ba42712f90?w=600&q=80' },
      { name: 'Chicken Teriyaki', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80' },
      { name: 'Miso Soup', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80' },
      { name: 'Edamame', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&q=80' },
      { name: 'Mochi Ice Cream', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80' },
      { name: 'Tempura', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80' },
      { name: 'Gyoza', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80' },
      { name: 'Ramen Bowl', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80' },
      { name: 'Green Tea', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80' }
    ],
    Mexican: [
      { name: 'Beef Taco', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80' },
      { name: 'Chicken Burrito', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80' },
      { name: 'Quesadilla', image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&q=80' },
      { name: 'Nachos', image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&q=80' },
      { name: 'Guacamole', image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600&q=80' },
      { name: 'Churros', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80' },
      { name: 'Rice & Beans', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80' },
      { name: 'Salsa Verde', image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=600&q=80' },
      { name: 'Carnitas', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80' },
      { name: 'Margarita', image: 'https://images.unsplash.com/photo-1544737151-6e4b9d1b3d8a?w=600&q=80' }
    ],
    Chinese: [
      { name: 'Sweet & Sour Pork', image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=600&q=80' },
      { name: 'Kung Pao Chicken', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80' },
      { name: 'Fried Rice', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80' },
      { name: 'Spring Rolls', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80' },
      { name: 'Dumplings', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80' },
      { name: 'Fortune Cookies', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80' },
      { name: 'Chow Mein', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80' },
      { name: 'Hot & Sour Soup', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80' },
      { name: 'Orange Chicken', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80' },
      { name: 'Jasmine Tea', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80' }
    ]
  };
  restaurants.forEach((restaurant, index) => {
    const cuisine = restaurant.cuisine;
    const menuOptions = menusByCategory[cuisine] || menusByCategory['American'];
    
    // Create 10-15 menu items per restaurant
    for (let i = 0; i < 12; i++) {
      const randomItem = getRandomElement(menuOptions);
      const price = Math.floor(Math.random() * 25) + 5; // $5-$30
      
      menuItems.push({
        restaurant_id: null, // Will be set after restaurants are created
        name: `${randomItem.name}`,
        description: `Delicious ${randomItem.name.toLowerCase()} prepared with fresh ingredients`,
        price: price,
        image_url: randomItem.image,
        category: getRandomElement(categories),
        is_available: Math.random() > 0.1 // 90% available
      });
    }
  });

  return menuItems;
};
// Clear existing data
const clearData = async () => {
  try {
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await MenuItem.deleteMany({});
    await Order.deleteMany({});
    await CartItem.deleteMany({});
    console.log('Existing data cleared');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Seed the database
const seedDatabase = async () => {
  try {
    await connectDB();
    await clearData();

    console.log('Creating users...');
    // Create users with proper password hashing
    const users = [];
    for (const userData of usersData) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      users.push({
        ...userData,
        password: hashedPassword,
        createdAt: randomDate()
      });
    }
    const createdUsers = await User.insertMany(users);
    console.log(`Created ${createdUsers.length} users`);

    console.log('Creating restaurants...');
    // Create restaurants
    const restaurantsWithDates = restaurantsData.map(restaurant => ({
      ...restaurant,
      createdAt: randomDate()
    }));
    const createdRestaurants = await Restaurant.insertMany(restaurantsWithDates);
    console.log(`Created ${createdRestaurants.length} restaurants`);

    console.log('Creating menu items...');
    // Create menu items
    const menuItemsData = createMenuItems(createdRestaurants);
    // Assign restaurant IDs to menu items
    let itemIndex = 0;
    const menuItemsWithRestaurants = [];
    createdRestaurants.forEach(restaurant => {
      for (let i = 0; i < 12; i++) {
        if (itemIndex < menuItemsData.length) {
          menuItemsWithRestaurants.push({
            ...menuItemsData[itemIndex],
            restaurant_id: restaurant._id,
            createdAt: randomDate()
          });
          itemIndex++;
        }
      }
    });
    
    const createdMenuItems = await MenuItem.insertMany(menuItemsWithRestaurants);
    console.log(`Created ${createdMenuItems.length} menu items`);

    console.log('Creating orders...');
    // Create orders
    const orders = [];
    const orderStatuses = ['pending', 'confirmed', 'preparing', 'on_the_way', 'delivered', 'cancelled'];
    
    for (let i = 0; i < 20; i++) {
      const user = getRandomElement(createdUsers);
      const restaurant = getRandomElement(createdRestaurants);
      const restaurantMenuItems = createdMenuItems.filter(item => 
        item.restaurant_id.toString() === restaurant._id.toString()
      );
      
      // Create 1-4 items per order
      const numItems = Math.floor(Math.random() * 4) + 1;
      const orderItems = [];
      let totalAmount = 0;
      
      for (let j = 0; j < numItems; j++) {
        const menuItem = getRandomElement(restaurantMenuItems);
        const quantity = Math.floor(Math.random() * 3) + 1;
        const itemTotal = menuItem.price * quantity;
        
        orderItems.push({
          menu_item_id: menuItem._id,
          quantity: quantity,
          price: menuItem.price
        });
        
        totalAmount += itemTotal;
      }
      
      orders.push({
        user_id: user._id,
        restaurant_id: restaurant._id,
        items: orderItems,
        total_amount: totalAmount,
        delivery_address: `${Math.floor(Math.random() * 9999) + 1} ${getRandomElement(['Main St', 'Oak Ave', 'Park Blvd', 'First St', 'Second Ave'])}, City, State ${Math.floor(Math.random() * 90000) + 10000}`,
        status: getRandomElement(orderStatuses),
        createdAt: randomDate()
      });
    }
    
    const createdOrders = await Order.insertMany(orders);
    console.log(`Created ${createdOrders.length} orders`);

    console.log('Creating cart items...');
    // Create cart items
    const cartItems = [];
    
    for (let i = 0; i < 20; i++) {
      const user = getRandomElement(createdUsers);
      const restaurant = getRandomElement(createdRestaurants);
      const restaurantMenuItems = createdMenuItems.filter(item => 
        item.restaurant_id.toString() === restaurant._id.toString()
      );
      const menuItem = getRandomElement(restaurantMenuItems);
      
      cartItems.push({
        user_id: user._id,
        restaurant_id: restaurant._id,
        menu_item_id: menuItem._id,
        quantity: Math.floor(Math.random() * 5) + 1,
        createdAt: randomDate()
      });
    }
    
    const createdCartItems = await CartItem.insertMany(cartItems);
    console.log(`Created ${createdCartItems.length} cart items`);

    console.log('\n=== SEED DATA SUMMARY ===');
    console.log(`✅ Users: ${createdUsers.length}`);
    console.log(`✅ Restaurants: ${createdRestaurants.length}`);
    console.log(`✅ Menu Items: ${createdMenuItems.length}`);
    console.log(`✅ Orders: ${createdOrders.length}`);
    console.log(`✅ Cart Items: ${createdCartItems.length}`);
    console.log('\n🎉 Database seeded successfully!');
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

// Run the seed function
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };