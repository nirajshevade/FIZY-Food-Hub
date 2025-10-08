# Food Hub - Complete Vercel Deployment Guide

## Project Overview
This is a full-stack Food Hub application with:
- **Frontend**: React + TypeScript + Vite + ShadCN UI
- **Backend**: Node.js + Express + MongoDB
- **Authentication**: JWT-based authentication
- **Database**: MongoDB (recommended: MongoDB Atlas)

## Prerequisites
1. Node.js (v16 or later)
2. Git
3. Vercel account
4. MongoDB Atlas account (for production database)

## Step-by-Step Deployment

### Phase 1: Setup MongoDB Atlas (Database)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account

2. **Create a Cluster**
   - Create a new cluster (free tier available)
   - Choose a cloud provider and region
   - Wait for cluster creation (2-3 minutes)

3. **Create Database User**
   - Go to "Database Access"
   - Add a new database user
   - Set username and password (save these!)
   - Grant "Read and write to any database" privileges

4. **Configure Network Access**
   - Go to "Network Access"
   - Add IP address: `0.0.0.0/0` (allow from anywhere)
   - Or add specific IPs for better security

5. **Get Connection String**
   - Go to "Clusters" > "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

### Phase 2: Deploy Backend to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to backend directory**
   ```bash
   cd backend
   ```

3. **Login to Vercel**
   ```bash
   vercel login
   ```

4. **Deploy backend**
   ```bash
   vercel --prod
   ```

5. **Configure Environment Variables**
   - Go to Vercel dashboard
   - Select your backend project
   - Navigate to Settings > Environment Variables
   - Add the following:
     ```
     NODE_ENV=production
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodhub?retryWrites=true&w=majority
     JWT_SECRET=your-super-secure-random-string-here
     JWT_EXPIRE=never
     PORT=5000
     ```

6. **Redeploy after adding environment variables**
   ```bash
   vercel --prod
   ```

7. **Note your backend URL** (e.g., `https://your-backend.vercel.app`)

### Phase 3: Deploy Frontend to Vercel

1. **Navigate to root directory**
   ```bash
   cd ..
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env.production
   ```

3. **Update .env.production with your backend URL**
   ```
   VITE_API_BASE_URL=https://your-backend.vercel.app/api
   ```

4. **Deploy frontend**
   ```bash
   vercel --prod
   ```

5. **Configure Environment Variables**
   - Go to Vercel dashboard
   - Select your frontend project
   - Navigate to Settings > Environment Variables
   - Add:
     ```
     VITE_API_BASE_URL=https://your-backend.vercel.app/api
     ```

6. **Redeploy frontend**
   ```bash
   vercel --prod
   ```

### Phase 4: Update CORS Configuration

1. **Update backend CORS settings** (if needed)
   - In your backend `server.js`, update CORS to allow your frontend domain:
   ```javascript
   app.use(cors({
     origin: [
       'http://localhost:8080',
       'https://your-frontend.vercel.app'
     ],
     credentials: true
   }));
   ```

2. **Redeploy backend** if changes were made

### Phase 5: Seed Database (Optional)

1. **Update seed script** (if you want to populate initial data)
   ```bash
   cd backend
   node seedData.js
   ```

## Troubleshooting

### Common Issues:

1. **CORS Errors**
   - Ensure frontend URL is added to CORS configuration
   - Check that API_BASE_URL is correctly set

2. **Database Connection Failed**
   - Verify MongoDB URI is correct
   - Check network access settings in MongoDB Atlas
   - Ensure database user has proper permissions

3. **Environment Variables Not Loading**
   - Redeploy after adding environment variables
   - Ensure variable names match exactly
   - For frontend variables, they must start with `VITE_`

4. **API Routes Not Found**
   - Verify vercel.json configuration in backend
   - Check that all API routes are properly exported

### Verification Steps:

1. **Test Backend Health**
   - Visit: `https://your-backend.vercel.app/api/health`
   - Should return: `{"status":"OK","message":"Food Hub API is running"}`

2. **Test Frontend**
   - Visit your frontend URL
   - Try registration/login functionality
   - Check browser console for any API errors

## File Structure Created

```
project-root/
├── vercel.json (frontend routing config)
├── .env.example (frontend env template)
└── backend/
    ├── vercel.json (backend serverless config)
    └── .env.example (backend env template)
```

## Important Notes

- **Security**: Never commit actual `.env` files to git
- **Database**: Use MongoDB Atlas for production (free tier available)
- **Domains**: You can add custom domains in Vercel dashboard
- **Monitoring**: Enable Vercel Analytics for performance monitoring
- **Updates**: Use `vercel --prod` to deploy updates

## Next Steps

1. Test all functionality on production
2. Set up custom domains (optional)
3. Configure monitoring and analytics
4. Set up CI/CD with GitHub integration
5. Consider adding rate limiting and additional security measures

Your Food Hub application should now be fully deployed and accessible on Vercel!