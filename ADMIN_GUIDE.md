# Mart CRM - Full Stack Next.js Application

Welcome to **Mart CRM**, a modern, fully-featured Customer Relationship Management platform built with Next.js. This is a complete clone inspired by HubSpot with proper authentication, Stripe integration, and a comprehensive dashboard.

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

The application will be available at **http://localhost:3000**

---

## 🔐 Admin Credentials

Use these credentials to login to the admin dashboard:

```
Email:    admin@martcrm.com
Password: @Abc123456
```

---

## 📋 Features

### Public Pages
- **Home** - Hero section with feature highlights
- **Features** - Detailed feature descriptions
- **Pricing** - Three-tier pricing with Stripe checkout integration
- **About** - Company information and team details
- **Blog** - Blog articles and insights
- **Customers** - Testimonials and customer success stories
- **Contact** - Contact form
- **Integrations** - Integration marketplace
- **Privacy Policy** - Privacy information
- **Terms of Service** - Legal terms

### Authentication
- **Login** - Secure login with JWT tokens
- **Register** - User registration
- **Admin Access** - Dedicated admin account with elevated privileges
- **Session Management** - Persistent login with token storage

### Dashboard
- **Dashboard Home** - Overview with key metrics and quick actions
- **Contacts** - Manage and organize customer contacts
- **Deals** - Track sales pipeline and deal stages
- **Campaigns** - Email marketing campaigns
- **Analytics** - Sales analytics and performance metrics
- **Settings** - Account and user settings

### Billing & Payment
- **Pricing Page** - Three pricing tiers (Starter, Professional, Enterprise)
- **Stripe Integration** - Secure payment processing
- **Success/Cancel Pages** - Checkout status pages
- **Subscription Management** - Handle subscription changes

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16.1.1** | React framework with server components |
| **TypeScript 5.x** | Type-safe JavaScript |
| **Tailwind CSS v4** | Utility-first styling |
| **React 19.2.3** | UI library |
| **Stripe SDK** | Payment processing |
| **jsonwebtoken** | JWT authentication |
| **bcrypt** | Password hashing |
| **better-sqlite3** | SQLite database |

---

## 📦 Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_your_key_here
STRIPE_SECRET_KEY=sk_test_your_key_here

# Stripe Price IDs
NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID=price_starter_test_29
NEXT_PUBLIC_STRIPE_PROFESSIONAL_PRICE_ID=price_professional_test_79
NEXT_PUBLIC_STRIPE_ENTERPRISE_PRICE_ID=price_enterprise_test_199

# Database
DATABASE_PATH=./data/martcrm.db

# Admin Credentials
ADMIN_EMAIL=admin@martcrm.com
ADMIN_PASSWORD=@Abc123456

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_12345
```

---

## 🔑 API Routes

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### User Management
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

### Contacts
- `GET /api/contacts` - List contacts with pagination
- `POST /api/contacts` - Create new contact

### Stripe
- `POST /api/stripe/checkout` - Create checkout session
- `POST /api/stripe/webhook` - Handle Stripe webhooks

---

## 💳 Stripe Configuration

### Setting up Stripe Integration

1. **Create a Stripe Account**: Visit [stripe.com](https://stripe.com)

2. **Get Your API Keys**:
   - Navigate to Dashboard → Developers → API Keys
   - Copy your Publishable Key (starts with `pk_`)
   - Copy your Secret Key (starts with `sk_`)

3. **Create Price Objects**:
   ```bash
   # In Stripe Dashboard, create three recurring prices:
   - Starter Plan: $29/month
   - Professional Plan: $79/month
   - Enterprise Plan: $199/month
   ```

4. **Update Environment Variables**:
   - Add your keys to `.env.local`
   - Add your price IDs from Stripe dashboard

5. **Test Stripe Integration**:
   - Use test card: `4242 4242 4242 4242`
   - Expiry: Any future date
   - CVC: Any 3 digits

---

## 🗄️ Database Schema

The application uses SQLite with the following tables:

### Users Table
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  firstName TEXT,
  lastName TEXT,
  role TEXT DEFAULT 'user',
  isActive BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Contacts Table
```sql
CREATE TABLE contacts (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  company TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

### Deals Table
```sql
CREATE TABLE deals (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  name TEXT NOT NULL,
  value DECIMAL(10, 2),
  stage TEXT DEFAULT 'qualification',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

### Subscriptions Table
```sql
CREATE TABLE subscriptions (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  stripeCustomerId TEXT,
  plan TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  startDate TIMESTAMP,
  endDate TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Add all variables from .env.local
```

### Deploy to Other Platforms

1. **Build**: `npm run build`
2. **Start**: `npm run start`
3. **Environment**: Set all `.env.local` variables in your hosting platform

---

## 📝 Login Flow

1. Navigate to `/login` or `/register`
2. **For Admin**: Use `admin@martcrm.com` and `@Abc123456`
3. **For Demo Users**: Enter any email and password
4. Receive JWT token stored in localStorage
5. Access protected routes and dashboard

---

## 💰 Pricing Plans

### Starter - $29/month
- Up to 500 contacts
- Basic deal tracking
- Email integration
- Mobile app
- Community support

### Professional - $79/month ⭐ (Most Popular)
- Unlimited contacts
- Advanced pipeline management
- Email & phone integration
- Mobile app
- API access
- Priority support
- Advanced reporting

### Enterprise - $199/month
- Everything in Professional
- Custom workflows
- Full integrations
- Dedicated account manager
- Custom reporting
- Advanced security
- SLA guarantee
- 24/7 phone support

---

## 🔒 Security Features

- ✅ JWT authentication with 7-day expiration
- ✅ Password hashing with bcrypt
- ✅ Environment variable protection
- ✅ HTTPS ready for production
- ✅ Admin role-based access control
- ✅ Secure token storage in localStorage
- ✅ Protected API routes with token verification

---

## 📊 Dashboard Sections

### Overview
- Key metrics (Total Contacts, Active Deals, Revenue, Conversion Rate)
- Recent activity feed
- Quick action buttons

### Contacts
- Full contact management
- Search and filter
- Add/edit/delete contacts
- Contact details view

### Deals
- Sales pipeline visualization
- Deal tracking by stage
- Deal value monitoring
- Stage management

### Campaigns
- Email campaign creation
- Campaign performance metrics
- Open rates and engagement tracking
- Campaign scheduling

### Analytics
- Revenue charts and trends
- Conversion funnel analysis
- Top performing sales reps
- Custom report generation

### Settings
- Account preferences
- Notification settings
- Theme selection
- Account deletion

---

## 🎨 Design System

### Colors
- Primary Blue: `#2563EB`
- Secondary Gray: `#6B7280`
- Success Green: `#10B981`
- Danger Red: `#EF4444`

### Typography
- Headings: Bold (600-700 weight)
- Body: Regular (400 weight)
- Sizes: Responsive using Tailwind's scale

### Components
- Navigation bars with logo and CTA
- Hero sections with gradients
- Feature cards (2-3 columns)
- Pricing cards with highlights
- Forms with validation
- Dashboards with sidebar navigation
- Tables with hover effects
- Buttons (primary, secondary, danger)

---

## 🐛 Troubleshooting

### Dev Server Not Starting
```bash
# Kill existing Node processes
taskkill /F /IM node.exe

# Clear Next.js cache
rm -r .next

# Restart dev server
npm run dev
```

### Port Already in Use
The app will automatically use the next available port (3001, 3002, etc.)

### Stripe Integration Issues
1. Verify API keys in `.env.local`
2. Check price IDs are correct
3. Test with Stripe test mode cards
4. Check browser console for errors

### Database Issues
```bash
# Delete and recreate database
rm -r data/martcrm.db
npm run dev
```

---

## 📞 Support

For issues or questions:
1. Check the [GitHub Issues](https://github.com)
2. Review the [Stripe Documentation](https://stripe.com/docs)
3. Check [Next.js Documentation](https://nextjs.org/docs)

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎉 Getting Started Guide

### Step 1: Login as Admin
```
Visit: http://localhost:3000/login
Email: admin@martcrm.com
Password: @Abc123456
```

### Step 2: Explore Dashboard
- View metrics and recent activity
- Add new contacts
- Create deals
- Check analytics

### Step 3: Test Pricing
```
Visit: http://localhost:3000/pricing
Click "Start Free Trial" on any plan
Enter test card: 4242 4242 4242 4242
```

### Step 4: Customize
- Update company name in settings
- Add your Stripe API keys
- Configure email notifications
- Customize dashboard colors

---

**Built with ❤️ using Next.js**
