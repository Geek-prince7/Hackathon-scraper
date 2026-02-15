#!/bin/bash

echo "=========================================="
echo "Hackathon Reminder System - Setup Script"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if command -v node &> /dev/null
then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js is installed: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js is not installed. Please install Node.js v14 or higher.${NC}"
    exit 1
fi

# Check npm
echo -e "${YELLOW}Checking npm installation...${NC}"
if command -v npm &> /dev/null
then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓ npm is installed: $NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm is not installed.${NC}"
    exit 1
fi

# Check MongoDB
echo -e "${YELLOW}Checking MongoDB installation...${NC}"
if command -v mongod &> /dev/null
then
    echo -e "${GREEN}✓ MongoDB is installed${NC}"
else
    echo -e "${YELLOW}⚠ MongoDB not found locally. You can:${NC}"
    echo -e "  1. Install MongoDB locally, or"
    echo -e "  2. Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas"
fi

echo ""
echo -e "${YELLOW}Installing npm dependencies...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install dependencies${NC}"
    exit 1
fi

# Create reports directory
echo ""
echo -e "${YELLOW}Creating reports directory...${NC}"
mkdir -p reports
echo -e "${GREEN}✓ Reports directory created${NC}"

echo ""
echo "=========================================="
echo -e "${GREEN}Setup completed successfully!${NC}"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Edit .env file with your MongoDB and email credentials"
echo "2. For Gmail, enable 2FA and create App Password:"
echo "   https://myaccount.google.com/apppasswords"
echo "3. Run 'npm start -- --now' to test the scraper"
echo "4. Run 'npm start' to start scheduled cron jobs"
echo ""
