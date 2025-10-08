# Food Hub Backend API

Node.js + Express + MongoDB backend for the Food Hub application.

## Features

- User authentication (register/login with JWT)
- Restaurant management (CRUD operations)
- Menu items management
- Shopping cart functionality
- Order management
- MongoDB database integration

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend directory with the following:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Seed the Database

Populate the database with sample restaurants and menu items:

```bash
node seed.js
```

### 4. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Restaurants
- `GET /api/restaurants` - Get all restaurants (with optional search query)
- `GET /api/restaurants/:id` - Get single restaurant
- `GET /api/restaurants/:id/menu` - Get menu items for a restaurant
- `POST /api/restaurants` - Create restaurant (protected)
- `PUT /api/restaurants/:id` - Update restaurant (protected)
- `DELETE /api/restaurants/:id` - Delete restaurant (protected)

### Cart
- `GET /api/cart` - Get user's cart items (protected)
- `GET /api/cart/count` - Get cart item count (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:id` - Update cart item quantity (protected)
- `DELETE /api/cart/:id` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get single order (protected)
- `PUT /api/orders/:id/status` - Update order status (protected/admin)

### Health Check
- `GET /api/health` - Check API status

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Database Models

- **User**: User accounts with authentication
- **Restaurant**: Restaurant information
- **MenuItem**: Menu items for each restaurant
- **CartItem**: Shopping cart items
- **Order**: Customer orders with items

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests
