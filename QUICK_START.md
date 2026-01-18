# MartCRM VPS Deployment - Quick Start Guide

## 📋 Pre-Deployment Checklist

Before starting, gather these credentials:

- [ ] Stripe Live Secret Key (from Stripe Dashboard)
- [ ] Stripe Live Publishable Key (from Stripe Dashboard)
- [ ] Stripe Webhook Secret (from Stripe Webhooks)
- [ ] Domain: `www.martcrm.org`
- [ ] VPS SSH Access

---

## 🚀 Quick Deployment Steps

### Step 1: SSH into VPS
```bash
ssh user@your_vps_ip
cd ~
```

### Step 2: Clone Project & Install
```bash
git clone <your-github-repo> martcrm
cd martcrm
npm run install:all
```

### Step 3: Configure Backend (.env)
```bash
cd backend
cp .env.example .env
nano .env
```

**Update these values in backend/.env:**
```env
NODE_ENV=production
PORT=5013
FRONTEND_URL=https://www.martcrm.org
JWT_SECRET=<generate: openssl rand -base64 32>
STRIPE_SECRET_KEY=sk_live_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_secret_here
```

### Step 4: Configure Frontend (.env.local)
```bash
cd ../frontend
cp .env.example .env.local
nano .env.local
```

**Update these values in frontend/.env.local:**
```env
NEXT_PUBLIC_BACKEND_URL=https://api.martcrm.org
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_key_here
NEXTAUTH_URL=https://www.martcrm.org
NEXTAUTH_SECRET=<generate: openssl rand -base64 32>
```

### Step 5: Build & Start
```bash
cd ~/martcrm
npm run build
pm2 start ecosystem.config.js
pm2 save
```

### Step 6: Setup Nginx
```bash
sudo cp nginx-martcrm.conf /etc/nginx/sites-available/martcrm
sudo ln -s /etc/nginx/sites-available/martcrm /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 7: Install SSL Certificate
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot certonly --nginx -d www.martcrm.org -d martcrm.org
```

### Step 8: Verify Everything Works
```bash
pm2 status
pm2 logs

# Test backend
curl -I https://api.martcrm.org/api/

# Test frontend
curl -I https://www.martcrm.org/
```

---

## 🔑 Default Login Credentials

**Email**: `admin@martcrm.com`  
**Password**: `@Abc123456`

⚠️ **Change password immediately after first login!**

---

## 📡 Port Configuration

- **Backend API**: `5013` (proxied through Nginx to HTTPS)
- **Frontend**: `5014` (proxied through Nginx to HTTPS)

---

## 🔗 Stripe Webhook Setup

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add Endpoint
3. URL: `https://www.martcrm.org/stripe/webhook`
4. Events: Select `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_succeeded`
5. Copy Signing Secret to `STRIPE_WEBHOOK_SECRET` in backend/.env

---

## 🛠️ Common Commands

```bash
# View application status
pm2 status

# View logs
pm2 logs

# Restart backend only
pm2 restart martcrm-backend

# Restart frontend only
pm2 restart martcrm-frontend

# Stop all
pm2 stop all

# Restart Nginx
sudo systemctl restart nginx

# View Nginx errors
sudo tail -f /var/log/nginx/error.log
```

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
sudo lsof -i :5013
kill -9 <PID>
```

**PM2 not starting?**
```bash
pm2 kill
pm2 start ecosystem.config.js
```

**Database locked?**
```bash
cd backend/database/
rm -f martcrm.db-wal martcrm.db-shm
```

**SSL Certificate issues?**
```bash
sudo certbot renew --force-renewal
sudo certbot certificates
```

---

## 📚 Full Documentation

See `DEPLOYMENT_GUIDE.md` for comprehensive deployment documentation with:
- Detailed environment variable explanations
- Database setup
- Firewall configuration
- Monitoring & maintenance
- Production optimization
- And much more!

---

**Version**: 1.0  
**Updated**: January 2026  
**Domain**: www.martcrm.org
