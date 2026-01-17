# MartCRM - Complete CRM & Marketing Automation Platform

A full-stack SaaS CRM platform built with Next.js 14, NestJS, Stripe integration, and SQLite database.

## 🚀 Features

- **Marketing Hub**: Landing pages, email campaigns, forms, analytics
- **Sales Hub**: Contacts, deals & pipelines, tasks, meeting scheduling
- **Service Hub**: Ticketing system, live chat, knowledge base
- **CMS Hub**: Blog system, SEO manager, page builder
- **Automation**: Workflow builder with triggers and actions
- **Billing**: Stripe checkout, subscription management, payment history

## 🛠 Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Recharts

### Backend
- NestJS
- TypeORM + SQLite
- Passport.js + JWT
- Stripe SDK
- Class Validator

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Environment Variables

**Backend** (`backend/.env`):
```
DATABASE_URL=sqlite:./database.sqlite
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
NODE_ENV=development
PORT=3000
```

**Frontend** (`frontend/.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## 🚀 Running the Application

### Development Mode
Runs both backend and frontend with hot reload:
```bash
npm run dev
```

### Production Build
Build both frontend and backend:
```bash
npm run build
```

Then start in production:
```bash
npm start
```

### Individual Commands
```bash
# Backend only
npm run dev:backend
npm run build:backend
npm start:backend

# Frontend only
npm run dev:frontend
npm run build:frontend
npm start:frontend

# Linting
npm run lint

# Testing
npm test

# Clean build artifacts
npm run clean
```

## 📁 Project Structure
```
martcrm/
├── backend/           # NestJS API server
│   ├── src/
│   │   ├── modules/   # Feature modules (auth, users, billing, etc.)
│   │   └── database/  # Entities and migrations
│   └── dist/          # Compiled code
│   
├── frontend/          # Next.js application
│   ├── app/           # App router pages and layouts
│   ├── components/    # React components
│   └── .next/         # Built application
│   
└── package.json       # Root configuration for monorepo
```

## 🔌 API Endpoints

**Base URL**: `http://localhost:3000/api`

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh JWT token

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user details
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Billing
- `POST /billing/checkout` - Create Stripe checkout session
- `POST /billing/webhook` - Handle Stripe webhooks
- `GET /billing/subscription` - Get user subscription

### Stripe
- `POST /stripe/payment-intent` - Create payment intent
- `GET /stripe/customer` - Get customer data

## 🗄️ Database

Using SQLite for simplicity. For production, consider migrating to PostgreSQL:

```bash
# Database files are stored in backend/database/
```

## 📝 Development Notes

- **Hot Reload**: Changes to backend/frontend automatically reload
- **Type Safety**: Full TypeScript support across stack
- **API Documentation**: Available via Swagger (NestJS)
- **Environment Variables**: See `.env` files in backend/ and frontend/

## 🚢 Deployment

See detailed deployment guide in the VPS deployment instructions above.

### Quick Hostinger VPS Deployment
```bash
# SSH into your VPS
ssh root@your_vps_ip

# Clone and setup
git clone your_repo_url
cd martcrm
npm run install:all
npm run build

# Start with PM2 (see ecosystem.config.js setup)
```

## 📄 License

UNLICENSED - Private Project

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Environment variables are already configured in `.env`

4. Start the backend server:
```bash
npm run start:dev
```

Backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Create `.env.local` file:
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51Rj5hgP8AiWBMTxDEtGwMqc9iAhhpeYev13pI1KAjPpQUVHq8c2yyi2aN47tt73XxScue80Lch91f5K9zyzVGhtC00UIBBFWil
NEXTAUTH_SECRET=martcrm_nextauth_secret_change_in_production_2026
NEXTAUTH_URL=http://localhost:3000
```

4. Start the frontend server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🧪 Testing

### Test Authentication
1. Go to `http://localhost:3000/register`
2. Create a new account
3. Log in at `http://localhost:3000/login`
4. Access dashboard at `http://localhost:3000/dashboard`

### Test Stripe Integration
1. Navigate to `http://localhost:3000/pricing`
2. Click "Get Started" on any plan
3. Use Stripe test card: `4242 4242 4242 4242`
4. Expiry: Any future date
5. CVC: Any 3 digits
6. Complete checkout
7. Verify subscription in `/dashboard/billing`

### Test Webhooks (Optional)
Install Stripe CLI and run:
```bash
stripe listen --forward-to localhost:3001/stripe/webhook
stripe trigger checkout.session.completed
```

## 📁 Project Structure

```
c:/batch 4/
├── frontend/           # Next.js 14 application
│   ├── app/
│   │   ├── (public)/  # Public marketing pages
│   │   ├── dashboard/ # Protected dashboard
│   │   ├── billing/   # Payment success/cancel
│   │   └── login/     # Authentication
│   └── components/    # Reusable components
│
└── backend/           # NestJS application
    ├── src/
    │   ├── modules/   # Feature modules
    │   └── database/  # Entities & config
    └── database/      # SQLite database
```

## 🔑 Default Credentials

No default users. Register a new account at `/register`.

## 🌐 API Endpoints

### Authentication
- POST `/auth/register` - Create new account
- POST `/auth/login` - Login

### Users
- GET `/users/profile` - Get current user

### Billing
- GET `/billing/subscription` - Get current subscription
- GET `/billing/payments` - Get payment history

### Stripe
- POST `/stripe/create-checkout-session` - Create checkout
- POST `/stripe/webhook` - Webhook handler

## 🎨 Design Features

- Modern gradient-based UI
- Fully responsive (mobile, tablet, desktop)
- Smooth animations with Framer Motion
- Dark mode ready
- Accessibility focused

## 🔐 Security

- JWT-based authentication
- Bcrypt password hashing
- Role-based access control
- Stripe webhook signature verification
- Environment variable protection

## 📝 Environment Variables

### Backend (.env)
- `DATABASE_PATH` - SQLite database location
- `JWT_SECRET` - JWT signing secret
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Webhook signing secret
- `BACKEND_PORT` - Server port (default: 3001)
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env.local)
- `NEXT_PUBLIC_BACKEND_URL` - Backend API URL
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- `NEXTAUTH_SECRET` - NextAuth secret
- `NEXTAUTH_URL` - Application URL

## 🚢 Deployment

### Production Checklist
- [ ] Update Stripe keys to live mode
- [ ] Configure webhook endpoint with production URL
- [ ] Set strong JWT_SECRET and NEXTAUTH_SECRET
- [ ] Enable database migrations
- [ ] Set up SSL/TLS
- [ ] Configure CORS for production domain
- [ ] Set up monitoring and logging

## 📄 License

Copyright © 2026 MartCRM. All rights reserved.

## 🆘 Support

For issues or questions:
- Email: support@martcrm.org
- Documentation: https://martcrm.org/docs
