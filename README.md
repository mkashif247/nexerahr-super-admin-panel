# Super Admin App

A React-based super admin dashboard for managing user approvals and country restrictions.

## Features

- **Dashboard**: Overview of system statistics
- **User Management**: Approve/reject pending user registrations
- **Country Restrictions**: Manage restricted countries for signup approval

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your API URL:
```
VITE_API_URL=http://localhost:3000
```

4. Start development server:
```bash
npm run dev
```

## Usage

1. Login with super admin credentials
2. Navigate to Users to approve/reject pending registrations
3. Navigate to Countries to manage country restrictions
4. View dashboard for system overview

## API Endpoints

The app expects the following backend endpoints:
- `POST /super-admin/login` - Super admin authentication
- `GET /super-admin/stats` - Dashboard statistics
- `GET /super-admin/users/pending` - Pending users
- `PUT /super-admin/users/:id/approve` - Approve user
- `PUT /super-admin/users/:id/reject` - Reject user
- `GET /super-admin/countries` - List countries
- `POST /super-admin/countries` - Add country
- `PUT /super-admin/countries/:id/toggle` - Toggle country
- `DELETE /super-admin/countries/:id` - Delete country