#!/bin/bash

# Backend Integration Test Script
# This script helps you test the backend integration

echo "🚀 El-Awj Backend Integration Test"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if we're in the nextapp directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: Please run this script from the nextapp directory${NC}"
    exit 1
fi

echo -e "${BLUE}Step 1: Checking environment...${NC}"
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}⚠️  .env.local not found. Creating from example...${NC}"
    cp .env.example .env.local
    echo -e "${YELLOW}📝 Please edit .env.local with your configuration${NC}"
    echo -e "${YELLOW}   Especially set DATABASE_URL and NEXTAUTH_SECRET${NC}"
    echo ""
    echo "Generate a secret with: openssl rand -base64 32"
    echo ""
    read -p "Press enter when you've configured .env.local..."
else
    echo -e "${GREEN}✅ .env.local found${NC}"
fi

echo ""
echo -e "${BLUE}Step 2: Installing dependencies...${NC}"
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Dependencies installed${NC}"
else
    echo -e "${RED}❌ Failed to install dependencies${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}Step 3: Generating Prisma Client...${NC}"
npx prisma generate
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Prisma Client generated${NC}"
else
    echo -e "${RED}❌ Failed to generate Prisma Client${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}Step 4: Running database migrations...${NC}"
npx prisma migrate dev --name init
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database migrations applied${NC}"
else
    echo -e "${RED}❌ Failed to apply migrations${NC}"
    echo -e "${YELLOW}💡 Make sure PostgreSQL is running and DATABASE_URL is correct${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}Step 5: Seeding database...${NC}"
npx prisma db seed
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database seeded${NC}"
else
    echo -e "${RED}❌ Failed to seed database${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}🎉 Setup Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${BLUE}Test Accounts Created:${NC}"
echo "  📧 student1@elawj.com (password: password123)"
echo "  📧 student2@elawj.com (password: password123)"
echo "  📧 teacher@elawj.com (password: password123)"
echo "  📧 admin@elawj.com (password: password123)"
echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo "  1. Start dev server: npm run dev"
echo "  2. Open http://localhost:3000/login"
echo "  3. Login with one of the accounts above"
echo "  4. Explore the application!"
echo ""
echo -e "${BLUE}Useful Commands:${NC}"
echo "  • View database: npx prisma studio"
echo "  • Reset database: npx prisma migrate reset"
echo "  • View logs: npm run dev"
echo ""
echo -e "${YELLOW}📚 Read INTEGRATION_SUMMARY.md for testing details${NC}"
