# Role-Based UI Implementation

## Overview
The application now supports two distinct user roles with different interfaces and capabilities:

### Customer Role
- **Capabilities:**
  - Browse and search restaurants
  - View restaurant menus
  - Add items to cart
  - Place orders
  - View order history
  - Manage favorites

- **UI Features:**
  - Home page with featured restaurants
  - Restaurant listing and search
  - Shopping cart icon in navbar
  - Order tracking

### Owner Role
- **Capabilities:**
  - Create and manage restaurants
  - Add/update/delete menu items
  - Update restaurant details (name, description, cuisine, location)
  - Set menu item prices and availability
  - Toggle restaurant open/closed status
  - Manage minimum order amounts

- **UI Features:**
  - Owner Dashboard (`/owner/dashboard`)
  - Restaurant management interface
  - Menu item management
  - No cart functionality (owners don't order)

## Implementation Details

### Frontend Changes

#### 1. Authentication Context (`src/contexts/AuthContext.tsx`)
- Centralized user state management
- Provides `user`, `login`, `logout` functions
- Helper flags: `isCustomer`, `isOwner`, `isAdmin`

#### 2. Updated Auth Page (`src/pages/Auth.tsx`)
- Added role selection during registration (Customer/Owner radio buttons)
- Role-based redirect after login/registration:
  - Customers → Home page (`/`)
  - Owners → Owner Dashboard (`/owner/dashboard`)

#### 3. Owner Dashboard (`src/pages/OwnerDashboard.tsx`)
- Restaurant management:
  - Create new restaurants
  - View all owned restaurants
  - Update restaurant details
  - Delete restaurants
- Menu management:
  - Add menu items
  - Update prices and availability
  - Delete menu items
  - Toggle item availability with switch

#### 4. Updated Navbar (`src/components/Navbar.tsx`)
- Role-based navigation:
  - **Customers:** Home, Restaurants, Orders, Cart icon
  - **Owners:** Dashboard only
- Cart icon only visible to customers
- Uses AuthContext for user state

#### 5. App Router (`src/App.tsx`)
- Wrapped with `AuthProvider`
- Added `/owner/dashboard` route
- Protected routes with role checks

#### 6. API Client (`src/lib/api.ts`)
- Added owner-specific endpoints:
  - `getOwnerRestaurants()`
  - `createRestaurant(data)`
  - `updateRestaurant(id, data)`
  - `deleteRestaurant(id)`
  - `createMenuItem(restaurantId, data)`
  - `updateMenuItem(itemId, data)`
  - `deleteMenuItem(itemId)`

### Backend Changes

#### 1. User Model (`backend/models/User.js`)
- Updated role enum: `['customer', 'owner', 'admin']`
- Default role: `'customer'`

#### 2. Restaurant Model (`backend/models/Restaurant.js`)
- Added `owner_id` field (reference to User)
- Links restaurants to their owners

#### 3. Auth Controller (`backend/controllers/authController.js`)
- Register endpoint now accepts `role` parameter
- Login/Register responses include `role` field

#### 4. Auth Middleware (`backend/middleware/auth.js`)
- Added `ownerOnly` middleware
- Added `customerOnly` middleware
- Role-based access control

#### 5. Owner Controller (`backend/controllers/ownerController.js`)
- `getOwnerRestaurants` - Get all restaurants owned by user
- `createRestaurant` - Create new restaurant
- `updateRestaurant` - Update restaurant details
- `deleteRestaurant` - Delete restaurant and its menu items
- `createMenuItem` - Add menu item to restaurant
- `updateMenuItem` - Update menu item details
- `deleteMenuItem` - Remove menu item

#### 6. Owner Routes (`backend/routes/ownerRoutes.js`)
- All routes protected with `protect` and `ownerOnly` middleware
- Restaurant CRUD operations
- Menu item CRUD operations

#### 7. Server (`backend/server.js`)
- Registered `/api/owner` routes

## Testing the Implementation

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```

### 2. Start the Frontend
```bash
npm install
npm run dev
```

### 3. Test Customer Flow
1. Navigate to `/auth`
2. Sign up as a **Customer**
3. You should be redirected to the home page
4. Navbar shows: Home, Restaurants, Orders, Cart icon
5. Browse restaurants and add items to cart
6. Place orders

### 4. Test Owner Flow
1. Navigate to `/auth`
2. Sign up as a **Restaurant Owner**
3. You should be redirected to `/owner/dashboard`
4. Navbar shows: Dashboard only (no cart icon)
5. Create a new restaurant
6. Add menu items to your restaurant
7. Toggle menu item availability
8. Update prices and details

### 5. Test Role-Based Access
- Try accessing `/owner/dashboard` as a customer (should be denied)
- Try accessing cart as an owner (cart icon not visible)
- Verify API endpoints return 403 for unauthorized roles

## Key Files Modified/Created

### Frontend
- ✅ `src/contexts/AuthContext.tsx` (NEW)
- ✅ `src/pages/Auth.tsx` (MODIFIED)
- ✅ `src/pages/OwnerDashboard.tsx` (NEW)
- ✅ `src/components/Navbar.tsx` (MODIFIED)
- ✅ `src/App.tsx` (MODIFIED)
- ✅ `src/lib/api.ts` (MODIFIED)

### Backend
- ✅ `backend/models/User.js` (MODIFIED)
- ✅ `backend/models/Restaurant.js` (MODIFIED)
- ✅ `backend/controllers/authController.js` (MODIFIED)
- ✅ `backend/controllers/ownerController.js` (NEW)
- ✅ `backend/routes/ownerRoutes.js` (NEW)
- ✅ `backend/middleware/auth.js` (MODIFIED)
- ✅ `backend/server.js` (MODIFIED)

## Future Enhancements
- Order management for owners (view incoming orders)
- Delivery person assignment
- Analytics dashboard for owners
- Restaurant location/address management
- Image upload functionality
- Customer favorites and ratings
- Real-time order status updates
