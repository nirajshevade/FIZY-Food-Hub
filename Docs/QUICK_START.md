# Quick Start Guide - Role-Based Food Hub

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally or connection string ready

### 1. Backend Setup
```bash
cd backend
npm install

# Create .env file with:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# PORT=5000

npm start
```

### 2. Frontend Setup
```bash
# From project root
npm install
npm run dev
```

## 👥 User Roles

### Customer Account
**What they can do:**
- Browse restaurants
- Search for food items
- Add items to cart
- Place orders
- View order history

**How to test:**
1. Go to `/auth`
2. Click "Sign Up"
3. Select **"Customer"** radio button
4. Fill in details and register
5. You'll be redirected to the home page
6. Navbar shows: Home | Restaurants | Orders | 🛒

### Restaurant Owner Account
**What they can do:**
- Create and manage restaurants
- Add/edit/delete menu items
- Set prices and availability
- Update restaurant details
- Toggle restaurant open/closed status

**How to test:**
1. Go to `/auth`
2. Click "Sign Up"
3. Select **"Restaurant Owner"** radio button
4. Fill in details and register
5. You'll be redirected to `/owner/dashboard`
6. Navbar shows: Dashboard only (no cart)

## 🎯 Key Features

### For Customers
- **Home Page** (`/`) - Featured restaurants and categories
- **Restaurants** (`/restaurants`) - Browse all restaurants
- **Restaurant Detail** (`/restaurant/:id`) - View menu and add to cart
- **Cart** (`/cart`) - Review and checkout
- **Orders** (`/orders`) - Order history

### For Owners
- **Dashboard** (`/owner/dashboard`) - Manage everything
  - Create restaurants with details
  - Add menu items with prices
  - Toggle availability on/off
  - Update restaurant information
  - Delete items/restaurants

## 🔐 Security Features
- JWT authentication
- Role-based access control
- Protected API endpoints
- Middleware validation

## 📝 Sample Data

### Create a Restaurant (Owner)
```json
{
  "name": "Pizza Palace",
  "description": "Best pizzas in town",
  "cuisine": "Italian",
  "delivery_time": "30-40 min",
  "min_order": 15,
  "is_open": true
}
```

### Add Menu Item (Owner)
```json
{
  "name": "Margherita Pizza",
  "description": "Classic tomato and mozzarella",
  "price": 12.99,
  "category": "Pizza",
  "is_available": true
}
```

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify `.env` file exists with correct values
- Run `npm install` in backend folder

### Frontend won't connect
- Ensure backend is running on port 5000
- Check API_BASE_URL in `src/lib/api.ts`
- Clear browser cache and localStorage

### Role not working
- Sign out and sign in again
- Check user role in MongoDB
- Verify token is being sent in requests

## 📱 Testing Checklist

- [ ] Register as Customer
- [ ] Browse restaurants as Customer
- [ ] Add items to cart
- [ ] Place an order
- [ ] Register as Owner
- [ ] Create a restaurant
- [ ] Add menu items
- [ ] Toggle item availability
- [ ] Update prices
- [ ] Verify Owner can't access cart
- [ ] Verify Customer can't access owner dashboard

## 🎨 UI Differences

| Feature | Customer | Owner |
|---------|----------|-------|
| Home Page | ✅ Featured restaurants | ❌ Redirected to dashboard |
| Restaurants List | ✅ Browse & search | ❌ Not accessible |
| Cart Icon | ✅ Visible in navbar | ❌ Hidden |
| Dashboard | ❌ Not accessible | ✅ Full access |
| Orders | ✅ View own orders | 🔜 Coming soon (view incoming) |

## 🔄 Next Steps
1. Test both user flows
2. Create sample restaurants as Owner
3. Order from them as Customer
4. Explore the dashboard features

Enjoy your role-based Food Hub! 🍕🍔🍜
