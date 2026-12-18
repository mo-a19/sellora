# Sellora: WhatsApp AI Sales Agent

Sell on WhatsApp while you sleep.

Sellora is an AI sales agent for online stores. It recommends products, sends checkout links, tracks orders, recovers abandoned carts, runs broadcast campaigns and hands chats to a person when needed.

**Live demo:** https://mo-sellora.netlify.app

![Sellora landing page](docs/screenshot.png)

## Features

- **Try-the-AI chat** on the landing page
- **Shared inbox** with AI replies and human takeover
- **Catalog** with create, edit, delete, CSV import and a simulated Shopify sync
- **Orders** with tracking
- **Campaigns** and abandoned-cart recovery
- **AI Studio** for knowledge, guardrails and a playground (a hard discount cap is enforced)
- **Dashboard** with KPIs and a sales funnel, plus reports
- **Role-based demo logins:** Owner/Admin, Support Agent and Viewer, plus sign-up for your own store

## Tech stack

| Part | Used |
| --- | --- |
| Front end | HTML, CSS, vanilla JavaScript |
| Data | Browser localStorage |
| Hosting | Netlify (`netlify.toml` included) |

## Run locally

No build step.

```bash
git clone https://github.com/mo-a19/sellora.git
cd sellora
python3 -m http.server 8000
```

Open http://localhost:8000 and pick a demo login.

## Demo limits

- The demo AI is rule-based and answers only from the catalog.
- The store, customers and orders are fictional.
- WhatsApp messaging and payments are simulated and labelled.

## Production path

Next.js with Supabase, the WhatsApp Business API, Shopify, Stripe, and OpenAI or Claude on the server. API keys live in hosting environment variables, never in client code.
