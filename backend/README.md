# Job Portal Backend

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the backend directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGO_URI=mongodb://localhost:27017/job_portal

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

### 3. MongoDB Setup
Make sure MongoDB is running on your system. If you don't have MongoDB installed:
- Download and install MongoDB Community Server
- Or use MongoDB Atlas (cloud service)

### 4. Start the Server
```bash
npm start
# or
npm run dev
```

## API Endpoints

### User Routes (`/api/v1/user`)
- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `PUT /update-profile` - Update user profile

## Error Handling

The application now includes improved error handling:
- Environment variable validation on startup
- Better error messages in API responses
- Console logging for debugging
- Global error handler middleware

## Common Issues

### "Error logging in" with empty error object
This usually means:
1. Missing environment variables (check `.env` file)
2. Database connection issues
3. JWT_SECRET not configured

### Database connection errors
- Ensure MongoDB is running
- Check MONGO_URI in `.env` file
- Verify network connectivity

## Development

- The server will automatically validate required environment variables on startup
- Missing variables will cause the server to exit with helpful error messages
- All errors are now logged to console for debugging
