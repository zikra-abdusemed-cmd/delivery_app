# Delivery App Backend

Backend API for the delivery application built with NestJS and Supabase.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
1. Copy `env.example` to `.env`
2. Fill in your Supabase credentials:
   - Get your Supabase URL and keys from your Supabase project dashboard
   - Generate a JWT secret key
   - Get your Google Maps API key from Google Cloud Console

### 3. Database Setup
1. Create a new Supabase project
2. Run the SQL schema from `database/schema.sql` in your Supabase SQL editor
3. This will create all necessary tables and policies

### 4. Run the Application
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`
Swagger documentation at `http://localhost:3000/api`

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/profile` - Get user profile
- `POST /auth/register-admin` - Register admin (admin only)

### Users
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile

### Deliveries
- `POST /deliveries` - Create delivery order
- `GET /deliveries/my-deliveries` - Get user's deliveries
- `GET /deliveries/:id` - Get delivery by ID
- `PUT /deliveries/:id/status` - Update delivery status
- `POST /deliveries/:id/assign-driver` - Assign nearest driver (admin only)

### Drivers
- `PUT /drivers/location` - Update driver location (driver only)
- `PUT /drivers/status` - Update availability status (driver only)
- `GET /drivers/available` - Get available drivers

### Admin
- `GET /admin/dashboard` - Get dashboard statistics
- `GET /admin/users` - Get all users

## Default Admin Account
- Email: `admin@delivery.com`
- Password: `admin123`

## Tech Stack
- NestJS
- Supabase (PostgreSQL)
- JWT Authentication
- Swagger Documentation
- Socket.io (for real-time features)
