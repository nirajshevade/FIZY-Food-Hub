const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');

dotenv.config();

const restaurants = [
  {
    name: 'Burger Palace',
    description: 'Best burgers in town with fresh ingredients',
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    cuisine: 'Burgers, Fast Food',
    rating: 4.5,
    delivery_time: '20-30 min',
    min_order: 10,
    is_open: true,
  },
  {
    name: 'Pasta Paradise',
    description: 'Authentic Italian pasta dishes',
    image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800',
    cuisine: 'Italian, Pasta',
    rating: 4.8,
    delivery_time: '25-35 min',
    min_order: 15,
    is_open: true,
  },
  {
    name: 'Sushi Master',
    description: 'Fresh sushi and Japanese cuisine',
    image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800',
    cuisine: 'Japanese, Sushi',
    rating: 4.7,
    delivery_time: '30-40 min',
    min_order: 20,
    is_open: true,
  },
  {
    name: 'Pizza Express',
    description: 'Wood-fired pizzas with authentic Italian flavors',
    image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    cuisine: 'Pizza, Italian',
    rating: 4.6,
    delivery_time: '15-25 min',
    min_order: 12,
    is_open: true,
  },
  {
    name: 'Taco Fiesta',
    description: 'Authentic Mexican tacos and burritos',
    image_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
    cuisine: 'Mexican, Tacos',
    rating: 4.4,
    delivery_time: '20-30 min',
    min_order: 10,
    is_open: true,
  },
  {
    name: 'Salad Bowl',
    description: 'Healthy and fresh salad bowls',
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
    cuisine: 'Healthy, Salads',
    rating: 4.5,
    delivery_time: '15-20 min',
    min_order: 8,
    is_open: true,
  },
  {
    name: 'Indian Spice House',
    description: 'Traditional Indian curries and tandoori specials',
    image_url: 'https://images.unsplash.com/photo-1604908176997-43161b2e1d5d?w=800',
    cuisine: 'Indian, Curry',
    rating: 4.6,
    delivery_time: '25-35 min',
    min_order: 12,
    is_open: true,
  },
  {
    name: 'Chinese Dragon',
    description: 'Classic Chinese comfort dishes and dim sum',
    image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    cuisine: 'Chinese, Asian',
    rating: 4.5,
    delivery_time: '20-30 min',
    min_order: 10,
    is_open: true,
  },
  {
    name: 'BBQ Barn',
    description: 'Slow-smoked meats with house BBQ sauces',
    image_url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800',
    cuisine: 'BBQ, American',
    rating: 4.7,
    delivery_time: '30-45 min',
    min_order: 18,
    is_open: true,
  },
  {
    name: 'Vegan Delight',
    description: 'Plant-based meals packed with flavor',
    image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800',
    cuisine: 'Vegan, Healthy',
    rating: 4.6,
    delivery_time: '20-30 min',
    min_order: 9,
    is_open: true,
  },
  {
    name: 'Breakfast Club',
    description: 'All-day breakfast favorites',
    image_url: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=800',
    cuisine: 'Breakfast, Cafe',
    rating: 4.4,
    delivery_time: '15-25 min',
    min_order: 7,
    is_open: true,
  },
  {
    name: 'Dessert Haven',
    description: 'Cakes, pastries, and sweet treats',
    image_url: 'https://images.unsplash.com/photo-1504754524770-38fcb1a3a1ae?w=800',
    cuisine: 'Desserts, Bakery',
    rating: 4.5,
    delivery_time: '15-25 min',
    min_order: 6,
    is_open: true,
  },
  {
    name: 'Thai Orchid',
    description: 'Authentic Thai curries and noodle dishes',
    image_url: 'https://images.unsplash.com/photo-1604908554200-18f6c4cfaf6e?w=800',
    cuisine: 'Thai, Asian',
    rating: 4.7,
    delivery_time: '20-30 min',
    min_order: 11,
    is_open: true,
  },
  {
    name: 'Mediterranean Kitchen',
    description: 'Fresh Mediterranean plates and wraps',
    image_url: 'https://images.unsplash.com/photo-1543332164-6e82f355bad8?w=800',
    cuisine: 'Mediterranean, Greek',
    rating: 4.6,
    delivery_time: '20-30 min',
    min_order: 10,
    is_open: true,
  },
  {
    name: 'Prime Steakhouse',
    description: 'Premium steaks and classic sides',
    image_url: 'https://images.unsplash.com/photo-1551183053-f47d5a2f90f3?w=800',
    cuisine: 'Steak, American',
    rating: 4.8,
    delivery_time: '35-50 min',
    min_order: 25,
    is_open: true,
  },
  {
    name: 'Coffee Corner',
    description: 'Specialty coffee and light bites',
    image_url: 'https://images.unsplash.com/photo-1504754524770-4adccbd712c7?w=800',
    cuisine: 'Cafe, Coffee',
    rating: 4.3,
    delivery_time: '10-20 min',
    min_order: 5,
    is_open: true,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await Restaurant.deleteMany();
    await MenuItem.deleteMany();
    console.log('Cleared existing data');

    // Insert restaurants
    const createdRestaurants = await Restaurant.insertMany(restaurants);
    console.log('Restaurants seeded');

    // Create menu items for each restaurant
    const menuItems = [];

    // Burger Palace menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[0]._id,
        name: 'Classic Burger',
        description: 'Beef patty with lettuce, tomato, and special sauce',
        price: 8.99,
        image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        category: 'Burgers',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[0]._id,
        name: 'Cheese Burger',
        description: 'Double cheese with bacon and pickles',
        price: 10.99,
        image_url: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400',
        category: 'Burgers',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[0]._id,
        name: 'Veggie Burger',
        description: 'Plant-based patty with fresh vegetables',
        price: 9.99,
        image_url: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400',
        category: 'Burgers',
        is_available: true,
      }
    );

    // Indian Spice House menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[6]._id,
        name: 'Butter Chicken',
        description: 'Creamy tomato-based curry with tender chicken',
        price: 13.49,
        image_url: 'https://images.unsplash.com/photo-1668236543096-0a10a2c0e0e5?w=400',
        category: 'Curry',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[6]._id,
        name: 'Paneer Tikka Masala',
        description: 'Cottage cheese in spiced masala sauce',
        price: 11.99,
        image_url: 'https://images.unsplash.com/photo-1628294895950-850f6a55d2aa?w=400',
        category: 'Curry',
        is_available: true,
      }
    );

    // Chinese Dragon menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[7]._id,
        name: 'Kung Pao Chicken',
        description: 'Spicy stir-fry with peanuts and chilies',
        price: 12.49,
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f0d4d861b?w=400',
        category: 'Chinese',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[7]._id,
        name: 'Veg Hakka Noodles',
        description: 'Stir-fried noodles with vegetables',
        price: 9.49,
        image_url: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=400',
        category: 'Chinese',
        is_available: true,
      }
    );

    // BBQ Barn menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[8]._id,
        name: 'Smoked Brisket Plate',
        description: '12-hour smoked beef brisket with sides',
        price: 17.99,
        image_url: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
        category: 'BBQ',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[8]._id,
        name: 'Pulled Pork Sandwich',
        description: 'Slow-cooked pulled pork with slaw',
        price: 12.99,
        image_url: 'https://images.unsplash.com/photo-1604908554001-9f07cacdae66?w=400',
        category: 'BBQ',
        is_available: true,
      }
    );

    // Vegan Delight menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[9]._id,
        name: 'Quinoa Buddha Bowl',
        description: 'Quinoa with roasted veggies and tahini',
        price: 10.99,
        image_url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400',
        category: 'Vegan',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[9]._id,
        name: 'Tofu Stir-fry',
        description: 'Crispy tofu with mixed vegetables',
        price: 9.99,
        image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
        category: 'Vegan',
        is_available: true,
      }
    );

    // Breakfast Club menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[10]._id,
        name: 'Pancake Stack',
        description: 'Fluffy pancakes with maple syrup',
        price: 7.99,
        image_url: 'https://images.unsplash.com/photo-1587731602341-01ec68dfec0f?w=400',
        category: 'Breakfast',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[10]._id,
        name: 'English Breakfast',
        description: 'Eggs, beans, sausage, toast',
        price: 9.99,
        image_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400',
        category: 'Breakfast',
        is_available: true,
      }
    );

    // Dessert Haven menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[11]._id,
        name: 'Chocolate Lava Cake',
        description: 'Warm cake with molten chocolate center',
        price: 6.99,
        image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5f2b7a06?w=400',
        category: 'Dessert',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[11]._id,
        name: 'Cheesecake Slice',
        description: 'Classic New York-style cheesecake',
        price: 5.99,
        image_url: 'https://images.unsplash.com/photo-1568051243858-9d5d0bd18a45?w=400',
        category: 'Dessert',
        is_available: true,
      }
    );

    // Thai Orchid menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[12]._id,
        name: 'Pad Thai',
        description: 'Rice noodles with tamarind sauce and peanuts',
        price: 11.49,
        image_url: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400',
        category: 'Thai',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[12]._id,
        name: 'Green Curry',
        description: 'Spicy coconut curry with vegetables',
        price: 12.49,
        image_url: 'https://images.unsplash.com/photo-1625944525720-053eef054fd3?w=400',
        category: 'Thai',
        is_available: true,
      }
    );

    // Mediterranean Kitchen menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[13]._id,
        name: 'Chicken Gyro Wrap',
        description: 'Grilled chicken with tzatziki in pita',
        price: 9.49,
        image_url: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
        category: 'Mediterranean',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[13]._id,
        name: 'Falafel Plate',
        description: 'Falafel with hummus and salad',
        price: 8.99,
        image_url: 'https://images.unsplash.com/photo-1604908177004-7b39b9d75663?w=400',
        category: 'Mediterranean',
        is_available: true,
      }
    );

    // Prime Steakhouse menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[14]._id,
        name: 'Ribeye Steak',
        description: '12 oz ribeye grilled to perfection',
        price: 24.99,
        image_url: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400',
        category: 'Steak',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[14]._id,
        name: 'Steak Frites',
        description: 'Grilled steak with fries and herb butter',
        price: 21.99,
        image_url: 'https://images.unsplash.com/photo-1600891963934-85f9b69f0f77?w=400',
        category: 'Steak',
        is_available: true,
      }
    );

    // Coffee Corner menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[15]._id,
        name: 'Cappuccino',
        description: 'Rich espresso with steamed milk foam',
        price: 3.99,
        image_url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400',
        category: 'Coffee',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[15]._id,
        name: 'Avocado Toast',
        description: 'Sourdough topped with smashed avocado',
        price: 6.49,
        image_url: 'https://images.unsplash.com/photo-1541516160071-4bb0c5af65b8?w=400',
        category: 'Cafe',
        is_available: true,
      }
    );

    // Pasta Paradise menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[1]._id,
        name: 'Spaghetti Carbonara',
        description: 'Creamy pasta with bacon and parmesan',
        price: 12.99,
        image_url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
        category: 'Pasta',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[1]._id,
        name: 'Penne Arrabbiata',
        description: 'Spicy tomato sauce with garlic',
        price: 11.99,
        image_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
        category: 'Pasta',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[1]._id,
        name: 'Fettuccine Alfredo',
        description: 'Rich and creamy white sauce',
        price: 13.99,
        image_url: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400',
        category: 'Pasta',
        is_available: true,
      }
    );

    // Sushi Master menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[2]._id,
        name: 'California Roll',
        description: 'Crab, avocado, and cucumber',
        price: 9.99,
        image_url: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
        category: 'Sushi',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[2]._id,
        name: 'Salmon Nigiri',
        description: 'Fresh salmon over rice',
        price: 12.99,
        image_url: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400',
        category: 'Sushi',
        is_available: true,
      }
    );

    // Pizza Express menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[3]._id,
        name: 'Margherita Pizza',
        description: 'Classic tomato, mozzarella, and basil',
        price: 11.99,
        image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
        category: 'Pizza',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[3]._id,
        name: 'Pepperoni Pizza',
        description: 'Loaded with pepperoni and cheese',
        price: 13.99,
        image_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
        category: 'Pizza',
        is_available: true,
      }
    );

    // Taco Fiesta menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[4]._id,
        name: 'Beef Tacos',
        description: 'Three tacos with seasoned beef',
        price: 8.99,
        image_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
        category: 'Tacos',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[4]._id,
        name: 'Chicken Burrito',
        description: 'Large burrito with grilled chicken',
        price: 10.99,
        image_url: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
        category: 'Burritos',
        is_available: true,
      }
    );

    // Salad Bowl menu
    menuItems.push(
      {
        restaurant_id: createdRestaurants[5]._id,
        name: 'Caesar Salad',
        description: 'Romaine lettuce with caesar dressing',
        price: 7.99,
        image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
        category: 'Salads',
        is_available: true,
      },
      {
        restaurant_id: createdRestaurants[5]._id,
        name: 'Greek Salad',
        description: 'Fresh vegetables with feta cheese',
        price: 8.99,
        image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
        category: 'Salads',
        is_available: true,
      }
    );

    await MenuItem.insertMany(menuItems);
    console.log('Menu items seeded');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
