# OrderFlow Journal — Full-Stack Trading Analytics SaaS

A full-stack SaaS analytics platform built for futures and prop-firm traders to quantify auction-market setups (TPO, Volume Profile, CVD), monitor drawdown limits, and eliminate emotional rule-breaking.

**Live Production App:** [https://trading-analytics-one.vercel.app](https://trading-analytics-one.vercel.app)

## Key Features

- **Multi-Account Prop Drawdown Tracking:** Supports multiple evaluation, funded, and sim accounts with EOD, trailing, and static drawdown thresholds.
- **Automated R-Multiple & Expectancy Engine:** Calculates net PnL, Win Rate, Profit Factor, Average Win/Loss, and per-trade R-multiples based on configurable account risk rules (`0.5%` default).
- **Interactive Equity Curve Visualization:** Real-time Recharts area chart plotting cumulative PnL against prop firm maximum drawdown limits.
- **Bulk CSV Execution Importer:** Client-side PapaParse integration supporting drag-and-drop imports from Quantower, MetaTrader 5, and Rithmic.
- **Playbook Edge & Discipline Diagnostics:** Groups performance by custom order-flow setups and compares A+ rule-following trades against impulsive rule breaks.
- **Freemium SaaS Billing:** Enforces a 50-trade free tier limit with self-serve Stripe Checkout subscriptions ($15/mo) for unlimited Pro access.

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS, Recharts
- **Backend & Database:** Supabase (PostgreSQL), Supabase Auth, Row-Level Security (RLS)
- **Payments & Data Parsing:** Stripe Checkout API, PapaParse
- **Deployment:** Vercel CI/CD

## Database Architecture & Security

- **Relational Schema:** `profiles`, `accounts`, `playbooks`, and `trades` linked via foreign keys with cascading deletes and automatic user profile triggers.
- **Row-Level Security (RLS):** Every table enforces strict PostgreSQL `auth.uid()` policies so users can only query and mutate their own records.

## Local Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com
   cd trading-analytics
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure `.env.local` with your Supabase and Stripe keys (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_PRO_PRICE_ID`, `NEXT_PUBLIC_SITE_URL`).
4. Start the local server:
   ```bash
   npm run dev
   ```
