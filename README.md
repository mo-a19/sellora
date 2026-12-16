# Sellora — WhatsApp AI Sales Agent

Sell on WhatsApp while you sleep. AI agent for ecommerce stores: product
recommendations, checkout links, order tracking, abandoned-cart recovery,
broadcast campaigns and human handoff.

## Run / deploy
Static site — no build step. Drag this folder into Netlify (suggested site
name: `mo-sellora`) or serve locally: `python3 -m http.server`.

## Demo
- Landing page with a working try-the-AI WhatsApp chat.
- One-click demo logins: Owner/Admin, Support Agent, Viewer (read-only),
  plus signup for your own store workspace.
- Dashboard KPIs/funnel, shared inbox with AI replies + human takeover,
  catalog CRUD + CSV import + simulated Shopify sync, orders with tracking,
  campaigns + abandoned-cart recovery, AI Studio knowledge/guardrails/
  playground (hard discount cap enforced), reports, team & simulated
  billing, integrations, notifications, settings/reset.

## Honest limits
Static HTML/CSS/JS + localStorage. Demo store, customers and orders are
fictional. WhatsApp messaging and payments are simulated and labelled.
Demo AI is rule-based and catalog-grounded. Production path: Next.js +
Supabase + WhatsApp Business API + Shopify + Stripe + OpenAI/Claude
server-side, keys in hosting environment variables only.
