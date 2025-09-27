# Super Admin Setup Guide

## Overview
This super admin panel manages user approvals and country restrictions for the NexeraHR platform.

## Features
- **Dashboard**: System statistics and overview
- **User Management**: Approve/reject pending user registrations
- **Country Management**: Add/remove country restrictions

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm run start:dev
```

### 2. Super Admin App Setup
```bash
cd super-admin-app
npm install
npm run dev
```

### 3. Access the Panel
- URL: http://localhost:5173
- Email: admin@nexerahr.com
- Password: SuperAdmin123!

## How It Works

### Country Restriction Flow
1. User signs up from a restricted country
2. IP geolocation detects country
3. User gets "pending approval" status
4. Super admin receives notification
5. Super admin approves/rejects user
6. User receives email notification

### Super Admin Actions
1. **View Pending Users**: See all users awaiting approval
2. **Approve Users**: One-click approval with email notification
3. **Reject Users**: One-click rejection with email notification
4. **Manage Countries**: Add/remove country restrictions

## API Endpoints

### Authentication
- `POST /super-admin/login` - Super admin login

### Dashboard
- `GET /super-admin/stats` - System statistics

### User Management
- `GET /super-admin/users/pending` - Get pending users
- `PUT /super-admin/users/:id/approve` - Approve user
- `PUT /super-admin/users/:id/reject` - Reject user

### Country Management
- `GET /super-admin/countries` - List countries
- `POST /super-admin/countries` - Add country
- `PUT /super-admin/countries/:id/toggle` - Toggle country
- `DELETE /super-admin/countries/:id` - Delete country

## Environment Variables
- `VITE_API_URL`: Backend API URL (default: http://localhost:3000)

## Security Notes
- Super admin credentials are seeded in the database
- JWT tokens are used for authentication
- All API calls require proper authorization headers
