# InvoiceFlow - GST Invoice Management System

A complete invoicing solution for Indian businesses with GST compliance, built with Next.js 15.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Local Development Setup](#local-development-setup)
4. [Database Setup](#database-setup)
5. [Hostinger Deployment Guide](#hostinger-deployment-guide)
6. [Environment Variables](#environment-variables)
7. [Razorpay Integration](#razorpay-integration)
8. [Troubleshooting](#troubleshooting)

---

## Features

- Tax Invoice, Delivery Challan, Packing Slip, Purchase Order generation
- Payment Receipt tracking
- GST compliant (CGST, SGST, IGST support)
- Customer and Product management
- Multi-company support
- PDF export and print
- Signature and Seal upload
- 14-day free trial with subscription plans (Rs.299/month or Rs.2499/year)
- Razorpay payment integration
- Dark/Light theme support

---

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Payments**: Razorpay
- **State**: React Context + localStorage

---

## Local Development Setup

### Step 1: Prerequisites

Ensure you have installed:
- Node.js 18.x or higher (Download: https://nodejs.org)
- npm or yarn package manager
- Git (Download: https://git-scm.com)

Verify installation:
```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

### Step 2: Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/invoiceflow.git
cd invoiceflow
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Environment Setup

```bash
# Copy example env file
cp .env.example .env.local
```

Edit `.env.local` with your values (see Environment Variables section below).

### Step 5: Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Step 6: Test Login

Use demo credentials:
- **Super Admin**: admin@invoiceflow.com / Admin@123456
- **Demo User**: demo@company.com / Demo@123456

---

## Database Setup

### Step 1: Create Database on Hostinger

1. Login to Hostinger hPanel
2. Go to **Databases** > **MySQL Databases**
3. Create new database:
   - Database name: `invoiceflow`
   - Username: `invoiceflow_user`
   - Password: (generate strong password)
4. Note down credentials

### Step 2: Import Database Schema

**Option A: Via phpMyAdmin (Recommended)**
1. In hPanel, go to **Databases** > **phpMyAdmin**
2. Click **Enter phpMyAdmin**
3. Select your database (`invoiceflow`)
4. Click **Import** tab
5. Choose file: `scripts/database.sql`
6. Click **Go**

**Option B: Via Command Line (SSH)**
```bash
mysql -u invoiceflow_user -p invoiceflow < scripts/database.sql
```

### Step 3: Verify Tables Created

In phpMyAdmin, check these tables exist:
- users
- companies
- company_settings
- customers
- products
- invoices
- invoice_items
- delivery_challans
- challan_items
- packing_notes
- packing_items
- payment_receipts
- purchase_orders
- purchase_order_items
- templates
- subscriptions
- payment_history
- team_members
- activity_logs

### Step 4: Update Environment Variables

Add database credentials to `.env`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=invoiceflow
DB_USER=invoiceflow_user
DB_PASSWORD=YourSecurePassword123!
DATABASE_URL=mysql://invoiceflow_user:YourSecurePassword123!@localhost:3306/invoiceflow
```

### Database Schema Overview

| Table | Description |
|-------|-------------|
| users | User accounts with roles |
| companies | Company profiles and settings |
| customers | Customer/vendor contacts |
| products | Product/service catalog |
| invoices | Tax invoices with items |
| delivery_challans | Delivery challans |
| packing_notes | Packing slips |
| payment_receipts | Payment records |
| purchase_orders | Purchase orders |
| subscriptions | Subscription plans |
| templates | Invoice templates |

### Default Data Inserted

- Super Admin user: `admin@invoiceflow.com`
- 7 prebuilt invoice templates
- Views for reports (v_invoice_summary, v_monthly_revenue, v_customer_ledger)
- Stored procedures for invoice number generation

---

## Hostinger Deployment Guide

### Step 1: Build Production Bundle (Local Machine)

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test production build locally (optional)
npm start
```

### Step 2: Login to Hostinger

1. Go to https://www.hostinger.in
2. Login to your account
3. Go to **Hosting** section
4. Select your hosting plan

### Step 3: Enable Node.js Hosting

1. In Hostinger panel, go to **Advanced** > **Node.js**
2. If not enabled, click **Enable Node.js**
3. Note down:
   - Supported Node.js versions
   - Application root path

### Step 4: Upload Files via Git (Recommended Method)

**4.1 Create GitHub Repository:**
```bash
# Initialize git if not done
git init
git add .
git commit -m "Initial commit"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/invoiceflow.git
git branch -M main
git push -u origin main
```

**4.2 Connect Hostinger to GitHub:**
1. In Hostinger panel, go to **Files** > **Git**
2. Click **Create** or **Manage**
3. Click **Connect to GitHub**
4. Authorize Hostinger
5. Select your repository: `invoiceflow`
6. Branch: `main`
7. Click **Connect**

**4.3 Deploy:**
1. Click **Deploy** button
2. Wait for deployment to complete (2-5 minutes)

### Step 5: Upload Files via FTP (Alternative Method)

**5.1 Get FTP Credentials:**
1. Go to **Files** > **FTP Accounts**
2. Note down: Host, Username, Password, Port

**5.2 Required Files to Upload:**
```
.next/              (entire folder)
public/             (entire folder)
node_modules/       (entire folder - or run npm install on server)
package.json
package-lock.json
next.config.mjs
.env                (create with production values)
```

**5.3 Upload using FileZilla:**
1. Download FileZilla: https://filezilla-project.org
2. Connect: Host, Username, Password, Port 21
3. Navigate to `/public_html` on server
4. Upload all files

### Step 6: Configure Node.js Application

1. Go to **Advanced** > **Node.js**
2. Set configuration:

| Setting | Value |
|---------|-------|
| Node.js Version | 18.x.x or 20.x.x |
| Application Mode | Production |
| Application Root | /domains/yourdomain.com/public_html |
| Application URL | yourdomain.com |
| Application Startup File | node_modules/next/dist/bin/next |

3. Click **Save**

### Step 7: Set Environment Variables

1. In **Node.js** section, scroll to **Environment Variables**
2. Add each variable one by one:

```
NODE_ENV = production
NEXT_PUBLIC_APP_URL = https://yourdomain.com
NEXT_PUBLIC_RAZORPAY_KEY_ID = rzp_live_XXXXXXXXX
RAZORPAY_KEY_SECRET = XXXXXXXXXXXXXXXXXX
```

3. Click **Add** after each variable
4. Click **Restart Application**

### Step 8: Install Dependencies on Server

**Via Hostinger Terminal:**
1. Go to **Advanced** > **Terminal**
2. Run:
```bash
cd domains/yourdomain.com/public_html
npm install --production
```

**Via SSH (if available):**
```bash
ssh u123456789@yourdomain.com
cd domains/yourdomain.com/public_html
npm install --production
```

### Step 9: Start Application

1. Go to **Advanced** > **Node.js**
2. Click **Restart Application**
3. Wait 30-60 seconds

### Step 10: Configure Domain and SSL

1. Go to **Domains** section
2. Ensure domain points to Hostinger nameservers
3. Go to **SSL** > **Install**
4. Select your domain
5. Click **Install Free SSL**
6. Wait 5-10 minutes for activation

### Step 11: Verify Deployment

Visit https://yourdomain.com and test:
- [ ] Homepage loads correctly
- [ ] Login page works
- [ ] Can login with demo credentials
- [ ] Dashboard loads
- [ ] Can create new invoice
- [ ] Can add customer
- [ ] Can add product
- [ ] PDF preview works
- [ ] Payment gateway opens (if configured)

---

## Environment Variables

### .env.example File Contents

Copy to `.env.local` (development) or `.env` (production):

```env
# ====================================
# APP CONFIGURATION
# ====================================
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_APP_NAME=InvoiceFlow

# ====================================
# RAZORPAY PAYMENT GATEWAY
# ====================================
# Get from: https://dashboard.razorpay.com/app/keys
# TEST keys for development, LIVE keys for production

NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXXX
RAZORPAY_KEY_SECRET=XXXXXXXXXXXXXXXXXXXXXXXX

# ====================================
# SUPER ADMIN CREDENTIALS
# ====================================
SUPER_ADMIN_EMAIL=admin@invoiceflow.com
SUPER_ADMIN_PASSWORD=Admin@123456

# ====================================
# SUBSCRIPTION PLANS (Prices in INR)
# ====================================
MONTHLY_PLAN_PRICE=299
YEARLY_PLAN_PRICE=2499
TRIAL_DAYS=14

# ====================================
# DATABASE (Optional - for future)
# ====================================
# DATABASE_URL=mysql://user:pass@localhost:3306/invoiceflow

# ====================================
# EMAIL SERVICE (Optional)
# ====================================
# SMTP_HOST=smtp.hostinger.com
# SMTP_PORT=465
# SMTP_USER=noreply@yourdomain.com
# SMTP_PASSWORD=your_password
```

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| NODE_ENV | Environment | production |
| NEXT_PUBLIC_APP_URL | Your domain | https://yourdomain.com |
| NEXT_PUBLIC_RAZORPAY_KEY_ID | Razorpay key | rzp_live_XXXXX |
| RAZORPAY_KEY_SECRET | Razorpay secret | XXXXXXXXXXXXX |

---

## Razorpay Integration

### Step 1: Create Account
1. Go to https://razorpay.com
2. Sign up for business account
3. Complete KYC verification
4. Wait for approval (1-2 days)

### Step 2: Get API Keys
1. Login to Razorpay Dashboard
2. Go to **Settings** > **API Keys**
3. Click **Generate Key**
4. Save both Key ID and Key Secret

### Step 3: Test Cards
- **Success**: 4111 1111 1111 1111
- **Decline**: 4111 1111 1111 1234
- **UPI**: success@razorpay

### Step 4: Go Live
1. Replace test keys with live keys
2. Test with real transaction (Rs.1)
3. Verify payment in Razorpay dashboard

---

## Troubleshooting

### "Application Error" on Hostinger

```bash
# Check logs in Hostinger panel
# Go to Advanced > Node.js > View Logs

# Common fixes:
1. Verify all env variables are set
2. Ensure .next folder exists
3. Run: npm install --production
4. Restart application
```

### "Module not found" Error

```bash
cd domains/yourdomain.com/public_html
rm -rf node_modules
npm install --production
```

### Build Fails Locally

```bash
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Payment Not Working

1. Check Razorpay keys (test vs live)
2. Ensure HTTPS is enabled
3. Check browser console for errors
4. Verify webhook URL if configured

### 502 Bad Gateway

1. Restart Node.js app in panel
2. Check memory usage
3. Review error logs
4. Increase Node.js memory if possible

### Slow Performance

1. Enable gzip in Hostinger
2. Use Cloudflare CDN
3. Optimize images
4. Clear browser cache

---

## Quick Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build production
npm start            # Start production

# Deployment
git add .
git commit -m "Update"
git push origin main

# Server (via SSH)
npm install --production
pm2 restart all      # If using PM2
```

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@invoiceflow.com | Admin@123456 |
| Demo User | demo@company.com | Demo@123456 |

---

## Support

For issues, open a GitHub issue or contact support.

---

**Happy Invoicing!**
