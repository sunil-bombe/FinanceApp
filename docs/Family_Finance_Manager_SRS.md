# Family Finance Manager

## 1. Project Overview

### Project Name

**Family Finance Manager**

### Objective

Develop a responsive web application for managing family finances using
**Next.js**, **React**, and **TypeScript**. Data is stored in **Excel
(.xlsx)** files instead of a database.

## Features

-   Authentication (Admin & Family Member)
-   Dashboard
-   Income Management
-   Expense Management
-   Savings Goals
-   Investments
-   Loans
-   Budgets
-   Accounts
-   Reports
-   Import/Export (Excel, CSV, JSON, PDF)
-   Notifications
-   Global Search

## Technology Stack

### Frontend

-   Next.js 15
-   React 19
-   TypeScript
-   Tailwind CSS
-   shadcn/ui
-   React Hook Form
-   Zod
-   Recharts

### Backend

-   Next.js API Routes
-   Node.js

### Libraries

``` text
xlsx
fs-extra
dayjs
uuid
bcrypt
jsonwebtoken
```

## Storage

``` text
/data
 users.xlsx
 transactions.xlsx
 budgets.xlsx
 goals.xlsx
 categories.xlsx
 accounts.xlsx
 investments.xlsx
 loans.xlsx
 settings.xlsx
```

## Folder Structure

``` text
finance-manager/
├── app/
├── components/
├── features/
├── hooks/
├── lib/
├── services/
├── types/
├── utils/
├── data/
├── exports/
├── public/
├── styles/
└── middleware.ts
```

## Modules

### Authentication

-   Login
-   Logout
-   Change Password
-   Forgot Password
-   JWT Authentication
-   Role Based Access

### Dashboard

-   Income Summary
-   Expense Summary
-   Savings
-   Investments
-   Loans
-   Budget Status
-   Charts

### Income

Fields: - ID - Date - Source - Category - Amount - Account - Description

CRUD supported.

### Expenses

Fields: - ID - Date - Category - Amount - Paid Via - Receipt -
Description - Recurring

CRUD supported.

### Savings

-   Goal
-   Target
-   Current Amount
-   Progress
-   Due Date

### Investments

-   FD
-   RD
-   Mutual Funds
-   Stocks
-   Gold
-   PPF
-   NPS
-   EPF
-   Crypto

### Loans

-   Home
-   Personal
-   Vehicle
-   Education
-   Credit Card

### Budgets

Monthly category budgets with remaining balance.

### Accounts

-   Cash
-   Bank
-   UPI
-   Wallet
-   Credit Card

### Reports

-   Daily
-   Weekly
-   Monthly
-   Yearly
-   Custom Date

### Export

-   Excel
-   CSV
-   JSON
-   PDF

### Import

-   Excel
-   CSV

## Excel Design

### users.xlsx

\|UserID\|Name\|Username\|Password\|Role\|

### transactions.xlsx

\|ID\|Type\|Date\|Category\|Amount\|Account\|Description\|CreatedBy\|

### budgets.xlsx

\|Month\|Category\|Budget\|

### savings.xlsx

\|Goal\|Target\|Current\|Status\|

### investments.xlsx

\|Type\|Name\|Purchase\|Current\|Profit\|

### loans.xlsx

\|Bank\|Principal\|Outstanding\|EMI\|

### accounts.xlsx

\|Account\|Balance\|

## Charts

-   Income vs Expense
-   Expense by Category
-   Savings Trend
-   Budget Usage
-   Investment Allocation
-   Monthly Cash Flow

## Security

-   JWT
-   Password Hashing
-   Protected Routes
-   Auto Logout

## Validation

-   Required Fields
-   Positive Amounts
-   Valid Dates
-   Duplicate Checks

## Pages

-   Login
-   Dashboard
-   Income
-   Expenses
-   Savings
-   Investments
-   Loans
-   Budgets
-   Reports
-   Accounts
-   Users
-   Settings
-   Profile

## Architecture

``` text
UI
 ↓
Feature Layer
 ↓
Service Layer
 ↓
Excel Repository
 ↓
XLSX Files
```

## Implementation Plan

  Week   Tasks
  ------ ----------------------------------
  1      Setup, Auth, Layout, Excel Layer
  2      Users, Accounts, Categories
  3      Income & Expense
  4      Dashboard & Charts
  5      Savings, Budgets, Recurring
  6      Loans, Investments, Reports
  7      Import/Export, Settings
  8      Testing, Optimization, PWA

## Future Enhancements

-   OCR Receipt Scanning
-   AI Categorization
-   SMS Import
-   Bank Statement Import
-   Multi Currency
-   Offline Mode
-   PWA
-   Financial Health Score
-   Automatic Backup
-   Audit Logs
