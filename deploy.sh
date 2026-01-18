#!/bin/bash
# ==========================================
# MARTCRM DEPLOYMENT SETUP SCRIPT
# ==========================================
# This script automates the deployment setup on Hostinger VPS
# Run with: bash deploy.sh

set -e

echo "======================================"
echo "MartCRM Deployment Setup"
echo "======================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Update system
echo -e "${YELLOW}[1/8] Updating system packages...${NC}"
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js
echo -e "${YELLOW}[2/8] Installing Node.js 18...${NC}"
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 3. Install dependencies
echo -e "${YELLOW}[3/8] Installing system dependencies...${NC}"
sudo apt install -y git nginx pm2 sqlite3

# 4. Install PM2 globally
echo -e "${YELLOW}[4/8] Installing PM2 globally...${NC}"
sudo npm install -g pm2

# 5. Create logs directory
echo -e "${YELLOW}[5/8] Creating logs directory...${NC}"
mkdir -p logs

# 6. Install dependencies
echo -e "${YELLOW}[6/8] Installing npm dependencies...${NC}"
npm run install:all

# 7. Build applications
echo -e "${YELLOW}[7/8] Building applications...${NC}"
npm run build

# 8. Start with PM2
echo -e "${YELLOW}[8/8] Starting applications with PM2...${NC}"
pm2 start ecosystem.config.js
pm2 startup
pm2 save

echo ""
echo -e "${GREEN}======================================"
echo "✓ Deployment setup completed!"
echo "======================================"
echo -e "${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Update backend/.env with your configuration"
echo "2. Update frontend/.env.local with your configuration"
echo "3. Set up SSL certificate: sudo certbot certonly --nginx -d www.martcrm.org"
echo "4. Configure Nginx: sudo nano /etc/nginx/sites-available/martcrm"
echo "5. Enable Nginx: sudo ln -s /etc/nginx/sites-available/martcrm /etc/nginx/sites-enabled/"
echo "6. Test and restart Nginx: sudo nginx -t && sudo systemctl restart nginx"
echo ""
echo -e "${YELLOW}Verify deployment:${NC}"
echo "pm2 status"
echo "pm2 logs"
