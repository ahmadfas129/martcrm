# MartCRM Deployment - Environment Variables Summary

## 📦 Backend Environment Variables

**File**: `backend/.env`

```env
# Server
NODE_ENV=production
PORT=5013

# Database
DATABASE_PATH=./database/martcrm.db

# CORS
FRONTEND_URL=https://www.martcrm.org

# JWT (Security)
JWT_SECRET=<GENERATE: openssl rand -base64 32>
JWT_EXPIRATION=7d

# Stripe (Payment)
STRIPE_SECRET_KEY=sk_live_<your_live_secret_key>
STRIPE_WEBHOOK_SECRET=whsec_<your_webhook_secret>

# App
APP_NAME=MartCRM
APP_VERSION=1.0.0
```

### How to Generate Secrets

```bash
# Generate JWT_SECRET
openssl rand -base64 32

# Output example:
# Xt8+3mK9pL2jQ4wR5sT6uV7wX8yZ9aB+cD1eF2gH3i=
```

---

## 📱 Frontend Environment Variables

**File**: `frontend/.env.local`

```env
# API
NEXT_PUBLIC_BACKEND_URL=https://api.martcrm.org

# Stripe (Payment)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_<your_live_publishable_key>

# Authentication
NEXTAUTH_URL=https://www.martcrm.org
NEXTAUTH_SECRET=<GENERATE: openssl rand -base64 32>
```

---

## 🌐 Domain & Port Configuration

### Domain Setup
- **Main Domain**: www.martcrm.org
- **API Subdomain**: api.martcrm.org (optional, handled by same server via Nginx routing)
- **Protocol**: HTTPS (required for production)

### Port Configuration
- **Backend**: 5013 (internal, proxied by Nginx)
- **Frontend**: 5014 (internal, proxied by Nginx)
- **Nginx (HTTP)**: 80 (redirects to HTTPS)
- **Nginx (HTTPS)**: 443 (main entry point)

### How DNS Should Point
```
www.martcrm.org      → Your VPS IP
martcrm.org          → Your VPS IP
api.martcrm.org      → Your VPS IP (same server)
```

All three can point to the same IP because Nginx handles routing based on subdomain.

---

## 🔑 Stripe Configuration

### Where to Find Your Keys

1. **Stripe Dashboard**: https://dashboard.stripe.com
2. **Navigate to**: Developers → API keys
3. **Switch to**: Live Mode (toggle in top right)
4. **Copy these keys**:
   - **Secret Key** → `STRIPE_SECRET_KEY` in backend/.env
   - **Publishable Key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in frontend/.env.local

### Webhook Setup

1. **Dashboard**: Developers → Webhooks
2. **Add endpoint**:
   - **URL**: https://www.martcrm.org/stripe/webhook
   - **Events to select**:
     - `checkout.session.completed`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
     - `invoice.payment_succeeded`
3. **Copy Signing Secret** → `STRIPE_WEBHOOK_SECRET` in backend/.env

---

## 📋 File Locations on VPS

```
/home/username/martcrm/
├── backend/
│   ├── src/
│   ├── dist/
│   ├── .env                    ← Backend configuration (PRIVATE)
│   ├── .env.example            ← Template (shareable)
│   ├── database/
│   │   └── martcrm.db          ← SQLite database (auto-created)
│   └── package.json
├── frontend/
│   ├── app/
│   ├── .next/
│   ├── .env.local              ← Frontend configuration (PRIVATE)
│   ├── .env.example            ← Template (shareable)
│   └── package.json
├── ecosystem.config.js          ← PM2 configuration
├── nginx-martcrm.conf           ← Nginx configuration template
├── DEPLOYMENT_GUIDE.md          ← Full deployment guide
├── QUICK_START.md              ← Quick start guide
├── ENV_VARIABLES.md            ← This file
└── logs/
    ├── backend-error.log
    ├── backend-out.log
    ├── frontend-error.log
    └── frontend-out.log
```

---

## ⚙️ Nginx Configuration

The Nginx proxy configuration is set up to:

1. **Route API requests** → Backend (port 5013)
   - `/api/*` → http://127.0.0.1:5013/api/*
   - `/stripe/*` → http://127.0.0.1:5013/stripe/*

2. **Route frontend requests** → Next.js (port 5014)
   - `/` → http://127.0.0.1:5014/
   - `/_next/*` → Static assets (cached 365 days)

3. **SSL/TLS**
   - HTTP (80) → Redirects to HTTPS (443)
   - HTTPS (443) → Handles all requests

---

## 🔐 Security Checklist

- [ ] Change `JWT_SECRET` to a random 32-character string
- [ ] Change `NEXTAUTH_SECRET` to a random 32-character string
- [ ] Use Stripe LIVE keys (not test keys)
- [ ] Set `NODE_ENV=production`
- [ ] Set `FRONTEND_URL` to your HTTPS domain
- [ ] Set `NEXTAUTH_URL` to your HTTPS domain
- [ ] Enable SSL certificate (Let's Encrypt)
- [ ] Change default admin password after first login
- [ ] Enable firewall (UFW)
- [ ] Keep system packages updated

---

## 🔄 Database Notes

- **Type**: SQLite (file-based)
- **Location**: `backend/database/martcrm.db`
- **Auto-created**: Yes, on first run
- **Backup**: Copy `martcrm.db` regularly
- **Entities**: User, Contact, Deal, Event, Subscription, Payment

### Default Admin User (Created Automatically)
- **Email**: admin@martcrm.com
- **Password**: @Abc123456
- **Role**: ADMIN

⚠️ **Change password immediately after first login!**

---

## 📊 Application Ports Reference

| Service | Port | Protocol | Access |
|---------|------|----------|--------|
| Backend API | 5013 | HTTP | Internal only |
| Frontend | 5014 | HTTP | Internal only |
| Nginx HTTP | 80 | HTTP | Public (redirects to 443) |
| Nginx HTTPS | 443 | HTTPS | Public |
| SSH | 22 | SSH | Public (restrict in firewall) |

---

## 🧪 Testing Your Setup

```bash
# 1. Check if backend is running
curl http://127.0.0.1:5013/api/

# 2. Check if frontend is running
curl http://127.0.0.1:5014/

# 3. Check Nginx proxy
curl -I https://www.martcrm.org/

# 4. Check SSL certificate
echo | openssl s_client -servername www.martcrm.org -connect www.martcrm.org:443 2>/dev/null | openssl x509 -noout -dates

# 5. View PM2 processes
pm2 status
```

---

## 🚨 Troubleshooting Environment Variables

### Backend won't start
- Check if `STRIPE_SECRET_KEY` is set
- Check if `JWT_SECRET` is set and secure
- Check if `FRONTEND_URL` is correct

### Frontend shows 500 error
- Check if `NEXT_PUBLIC_BACKEND_URL` points to correct API
- Check if `NEXTAUTH_SECRET` is set
- Check if `NEXTAUTH_URL` matches your domain

### Stripe payments failing
- Verify `STRIPE_SECRET_KEY` is live (not test)
- Verify webhook secret is correct
- Check Stripe Dashboard for failed webhooks

### CORS errors
- Check if `FRONTEND_URL` in backend/.env matches frontend domain
- Restart backend: `pm2 restart martcrm-backend`

---

## 📖 Related Documentation

- [Full Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Quick Start Guide](QUICK_START.md)
- [Stripe Documentation](https://stripe.com/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)

---

**Last Updated**: January 2026  
**Version**: 1.0  
**Status**: Ready for Hostinger VPS Deployment
