# Seed Data Instructions

This file contains comprehensive dummy data for your Food Hub MongoDB database with 20 records for each collection:

## Collections Included:
- **Users** (20 records) - Mix of regular users and admins
- **Restaurants** (20 records) - Various cuisines and settings
- **Menu Items** (~240 records) - 12 items per restaurant with realistic data
- **Orders** (20 records) - Orders with multiple items and various statuses
- **Cart Items** (20 records) - Active cart items for users

## How to Use:

### 1. Setup Environment Variables
Copy `.env.example` to `.env` and update the MongoDB connection string:
```bash
cp .env.example .env
```

Edit `.env` file:
```
MONGO_URI=mongodb://localhost:27017/test
JWT_SECRET=your_jwt_secret_here
PORT=5000
NODE_ENV=development
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Seed Script
```bash
npm run seed
```

This will:
- Clear all existing data in the collections
- Create 20 users with hashed passwords (password: 'password123')
- Create 20 restaurants with different cuisines
- Create ~240 menu items (12 per restaurant)
- Create 20 orders with realistic data
- Create 20 cart items

## Sample Data Details:

### Users
- Mix of regular users and 2 admin users
- All passwords are hashed using bcrypt
- Default password: 'password123'
- Realistic names and email addresses

### Restaurants
- Various cuisines: Italian, American, Japanese, Mexican, Chinese, Indian, etc.
- Realistic ratings (3.9 - 4.9)
- Different delivery times and minimum orders
- Most restaurants are open (1 closed for testing)

### Menu Items
- Cuisine-appropriate items for each restaurant
- Prices range from $5-$30
- Different categories: Appetizer, Main Course, Dessert, Beverage, Side Dish
- 90% of items are available

### Orders
- Random combinations of menu items
- Various statuses: pending, confirmed, preparing, on_the_way, delivered, cancelled
- Realistic delivery addresses
- Total amounts calculated correctly

### Cart Items
- Active cart items for various users
- Linked to specific restaurants and menu items
- Random quantities (1-5)

## Database Structure
All data follows the MongoDB schema defined in your models with proper relationships using ObjectIds.

## Testing
After seeding, you can test your API endpoints with realistic data. The seed script provides a good foundation for development and testing.