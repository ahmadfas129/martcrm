# MartCRM Deployment Guide - Hostinger VPS

## Overview
This guide covers complete deployment of MartCRM (NestJS Backend + Next.js Frontend) on Hostinger VPS with domain www.martcrm.org

### Application Details
- **Backend**: NestJS API running on port **5013**
- **Frontend**: Next.js SSR application running on port **5014**
- **Database**: SQLite (included in the box)
- **Process Manager**: PM2
- **Reverse Proxy**: Nginx

---

## Prerequisites

### 1. VPS Requirements
- Node.js >= 18.x
- npm/yarn
- Git
- Nginx
- PM2 (for process management)
- SQLite3

### 2. Install Required Software

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Git
sudo apt install -y git

# Install Nginx
sudo apt install -y nginx

# Install PM2 globally
sudo npm install -g pm2

# Install SQLite3
sudo apt install -y sqlite3

# Verify installations
node -v
npm -v
git -v
```

---

## Application Structure on VPS

```
/home/username/martcrm/
├── backend/
│   ├── src/
│   ├── dist/
│   ├── .env          ← BACKEND ENV FILE
│   └── package.json
├── frontend/
│   ├── app/
│   ├── .next/
│   ├── .env.local    ← FRONTEND ENV FILE
│   └── package.json
├── ecosystem.config.js
├── package.json
└── logs/
    ├── backend-error.log
    ├── backend-out.log
    ├── frontend-error.log
    └── frontend-out.log
```

---

## Step 1: Clone and Setup Project

```bash
# SSH into your VPS
ssh user@your_vps_ip

# Navigate to home directory
cd ~

# Clone the repository
git clone <your-github-repo> martcrm
cd martcrm

# Create logs directory
mkdir -p logs

# Install all dependencies
npm run install:all
```

---

## Step 2: Backend Environment Configuration

Create `.env` file in the `backend/` directory:

```bash
cd backend
touch .env
```

### Backend `.env` File Content

```env
# ==========================================
# SERVER CONFIGURATION
# ==========================================
NODE_ENV=production
PORT=5013

# ==========================================
# DATABASE CONFIGURATION
# ==========================================
DATABASE_PATH=./database/martcrm.db

# ==========================================
# CORS & FRONTEND
# ==========================================
FRONTEND_URL=https://www.martcrm.org

# ==========================================
# JWT AUTHENTICATION
# ==========================================
JWT_SECRET=your_super_secret_jwt_key_change_this_12345
JWT_EXPIRATION=7d

# ==========================================
# STRIPE CONFIGURATION
# ==========================================
STRIPE_SECRET_KEY=sk_live_your_actual_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# ==========================================
# APPLICATION
# ==========================================
APP_NAME=MartCRM
APP_VERSION=1.0.0
```

**⚠️ Important Environment Variables to Update:**

| Variable | Where to Find |
|----------|-------------|
| `JWT_SECRET` | Generate a strong random string (use `openssl rand -base64 32`) |
| `STRIPE_SECRET_KEY` | Stripe Dashboard > Developers > API Keys > Secret Key (Live) |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard > Developers > Webhooks > Signing Secret |

---

## Step 3: Frontend Environment Configuration

Create `.env.local` file in the `frontend/` directory:

```bash
cd ../frontend
touch .env.local
```

### Frontend `.env.local` File Content

```env
# ==========================================
# API CONFIGURATION
# ==========================================
NEXT_PUBLIC_BACKEND_URL=https://api.martcrm.org

# ==========================================
# STRIPE PUBLIC KEY
# ==========================================
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_actual_stripe_publishable_key_here

# ==========================================
# NEXTAUTH CONFIGURATION
# ==========================================
NEXTAUTH_URL=https://www.martcrm.org
NEXTAUTH_SECRET=your_super_secret_nextauth_key_change_this_12345
```

**⚠️ Important Environment Variables to Update:**

| Variable | Where to Find |
|----------|-------------|
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard > Developers > API Keys > Publishable Key (Live) |
| `NEXTAUTH_SECRET` | Generate a strong random string (use `openssl rand -base64 32`) |

---

## Step 4: Build Applications

```bash
# From project root directory
cd ~/martcrm

# Build backend
npm run build:backend

# Build frontend
npm run build:frontend

# Verify builds
ls backend/dist/
ls frontend/.next/
```

---

## Step 5: Update PM2 Configuration

Update `ecosystem.config.js` in the root directory:

```javascript
module.exports = {
  apps: [
    {
      name: 'martcrm-backend',
      script: './backend/dist/main.js',
      instances: 1,
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 5013
      },
      error_file: './logs/backend-error.log',
      out_file: './logs/backend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
    },
    {
      name: 'martcrm-frontend',
      script: 'npm',
      args: 'start --prefix frontend',
      instances: 1,
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 5014
      },
      error_file: './logs/frontend-error.log',
      out_file: './logs/frontend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
    }
  ]
};
```

---

## Step 6: Start Applications with PM2

```bash
# From project root
cd ~/martcrm

# Start applications
pm2 start ecosystem.config.js

# Verify applications are running
pm2 list

# View logs
pm2 logs

# Setup PM2 to start on boot
pm2 startup
pm2 save
```

---

## Step 7: Nginx Configuration

### Create Nginx configuration file

```bash
sudo nano /etc/nginx/sites-available/martcrm
```

### Nginx Configuration Content

```nginx
# Upstream definitions
upstream backend {
    server 127.0.0.1:5013;
}

upstream frontend {
    server 127.0.0.1:5014;
}

# HTTP to HTTPS redirect
server {
    listen 80;
    listen [::]:80;
    server_name www.martcrm.org martcrm.org;

    # Certbot verification
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    # Redirect all HTTP to HTTPS
    location / {
        return 301 https://$server_name$request_uri;
    }
}

# HTTPS Configuration
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.martcrm.org martcrm.org;

    # SSL Certificates (will be generated by Certbot)
    ssl_certificate /etc/letsencrypt/live/www.martcrm.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/www.martcrm.org/privkey.pem;

    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml text/javascript 
               application/json application/javascript application/xml+rss 
               application/rss+xml font/truetype font/opentype 
               application/vnd.ms-fontobject image/svg+xml;

    # Client body size
    client_max_body_size 50M;

    # ==========================================
    # API ROUTES - Backend
    # ==========================================
    location /api/ {
        proxy_pass http://backend/api/;
        proxy_http_version 1.1;
        
        # Headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # WebSocket support
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # ==========================================
    # STRIPE WEBHOOK - Backend
    # ==========================================
    location /stripe/ {
        proxy_pass http://backend/stripe/;
        proxy_http_version 1.1;
        
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # ==========================================
    # FRONTEND - Next.js
    # ==========================================
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        
        # Headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # WebSocket support
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        
        # Cache control for static assets
        expires 30d;
    }

    # Static assets from Next.js
    location /_next/static/ {
        proxy_pass http://frontend/_next/static/;
        expires 365d;
        add_header Cache-Control "public, immutable";
    }

    # Static public files
    location /public/ {
        proxy_pass http://frontend/public/;
        expires 30d;
        add_header Cache-Control "public";
    }
}
```

### Enable Nginx configuration

```bash
# Create symlink
sudo ln -s /etc/nginx/sites-available/martcrm /etc/nginx/sites-enabled/martcrm

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## Step 8: SSL Certificate (Let's Encrypt)

### Install Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
```

### Generate SSL Certificate

```bash
sudo certbot certonly --nginx -d www.martcrm.org -d martcrm.org
```

### Auto-renewal Setup

```bash
# Test renewal
sudo certbot renew --dry-run

# Check renewal service
sudo systemctl status certbot.timer
```

---

## Step 9: Database Setup

### Initialize Database

```bash
cd ~/martcrm/backend

# The database will be automatically created on first run
# Database location: ./database/martcrm.db
```

### Database Content (Automatic)

- Admin user is automatically created on first startup:
  - **Email**: `admin@martcrm.com`
  - **Password**: `@Abc123456`
  - **Role**: ADMIN

**⚠️ Change admin password immediately after first login!**

---

## Step 10: Firewall Configuration

```bash
# Enable UFW firewall
sudo ufw enable

# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP
sudo ufw allow 80/tcp

# Allow HTTPS
sudo ufw allow 443/tcp

# Verify rules
sudo ufw status
```

---

## Deployment Verification Checklist

After deployment, verify everything is working:

```bash
# 1. Check PM2 processes
pm2 list

# 2. View application logs
pm2 logs martcrm-backend
pm2 logs martcrm-frontend

# 3. Test Backend API
curl -I https://api.martcrm.org/api/

# 4. Test Frontend
curl -I https://www.martcrm.org/

# 5. Check SSL Certificate
echo | openssl s_client -servername www.martcrm.org -connect www.martcrm.org:443 2>/dev/null | openssl x509 -noout -dates

# 6. Check database exists
ls -lah backend/database/

# 7. Test Stripe webhook connectivity (from Stripe Dashboard)
# Send test webhook and check backend logs
```

---

## Monitoring & Maintenance

### View Logs

```bash
# Real-time logs
pm2 logs

# Specific application
pm2 logs martcrm-backend
pm2 logs martcrm-frontend

# Nginx logs
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log
```

### Database Backup

```bash
# Create backup directory
mkdir -p ~/backups

# Backup database
cp backend/database/martcrm.db ~/backups/martcrm.db.backup.$(date +%Y%m%d_%H%M%S)

# Automate with cron (add to crontab)
# 0 2 * * * cp ~/martcrm/backend/database/martcrm.db ~/backups/martcrm.db.backup.$(date +\%Y\%m\%d)
```

### Restart Services

```bash
# Restart backend only
pm2 restart martcrm-backend

# Restart frontend only
pm2 restart martcrm-frontend

# Restart all
pm2 restart all

# Restart Nginx
sudo systemctl restart nginx
```

### Update Application

```bash
cd ~/martcrm

# Pull latest code
git pull origin main

# Rebuild
npm run build

# Restart services
pm2 restart all
```

---

## Troubleshooting

### Port Already in Use

```bash
# Check what's using port 5013
sudo lsof -i :5013

# Kill process
kill -9 <PID>
```

### Nginx Not Forwarding Correctly

```bash
# Test configuration
sudo nginx -t

# Check if Nginx is running
sudo systemctl status nginx

# Restart Nginx
sudo systemctl restart nginx
```

### PM2 Not Starting Applications

```bash
# Delete PM2 cache
pm2 kill

# Clear logs
pm2 flush

# Start again
pm2 start ecosystem.config.js
```

### SSL Certificate Issues

```bash
# Renew certificate manually
sudo certbot renew --force-renewal

# Check certificate validity
sudo certbot certificates
```

### Database Locked

```bash
# Remove WAL files if SQLite lock occurs
cd backend/database/
rm -f martcrm.db-wal martcrm.db-shm
```

---

## Environment Variables Summary

### Backend `.env`

| Variable | Example | Where to Find |
|----------|---------|---------------|
| `NODE_ENV` | `production` | Set manually |
| `PORT` | `5013` | Set for your VPS |
| `DATABASE_PATH` | `./database/martcrm.db` | Default |
| `FRONTEND_URL` | `https://www.martcrm.org` | Your domain |
| `JWT_SECRET` | Random 32 chars | Generate with `openssl rand -base64 32` |
| `JWT_EXPIRATION` | `7d` | Set manually |
| `STRIPE_SECRET_KEY` | `sk_live_...` | Stripe Dashboard |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` | Stripe Webhooks |

### Frontend `.env.local`

| Variable | Example | Where to Find |
|----------|---------|---------------|
| `NEXT_PUBLIC_BACKEND_URL` | `https://api.martcrm.org` | Your domain |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` | Stripe Dashboard |
| `NEXTAUTH_URL` | `https://www.martcrm.org` | Your domain |
| `NEXTAUTH_SECRET` | Random 32 chars | Generate with `openssl rand -base64 32` |

---

## Production Optimization

### Enable SPA Mode (Optional)

If not using Next.js SSR features, you can use standalone build:

```bash
# In frontend/next.config.ts
output: 'standalone'
```

### Increase Node.js Memory

```bash
# In PM2 config
node_args: "--max-old-space-size=512"
```

### Database Optimization

```bash
# Analyze database
sqlite3 database/martcrm.db "ANALYZE;"

# Optimize database
sqlite3 database/martcrm.db "VACUUM;"
```

---

## Support & Documentation

- **NestJS**: https://docs.nestjs.com
- **Next.js**: https://nextjs.org/docs
- **Stripe**: https://stripe.com/docs
- **PM2**: https://pm2.keymetrics.io
- **SQLite**: https://www.sqlite.org/docs.html

---

## Quick Commands Reference

```bash
# Start applications
pm2 start ecosystem.config.js

# Check status
pm2 status

# View logs
pm2 logs

# Restart all
pm2 restart all

# Stop all
pm2 stop all

# Delete all
pm2 delete all

# Test Nginx
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Update code
git pull && npm run build && pm2 restart all
```

---

**Last Updated**: January 2026  
**Version**: 1.0  
**Domain**: www.martcrm.org  
**Ports**: Backend 5013, Frontend 5014
