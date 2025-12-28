# Javal Casino Lite 🎰

A high-performance, lightweight React application serving as a front-end demonstration of the Javal Casino ecosystem. This "Lite" version is optimized for rapid loading and seamless deployment within subdirectories (e.g., `/casino-v1/`).

---

## 💎 PRO Version - Only 159$
Experience the full suite of features including real game integration, live community chat, and advanced wallet management at:
👉 **[https://javal.ge/casino-v1/](https://javal.ge/casino-v1/)**

👉 levanjavakhishvili.1@gmail.com
---

## 🚀 Lite Version Features

- **Subfolder Compatibility**: Engineered to work out-of-the-box in nested production environments without broken paths or routing errors.
- **Dynamic Home Lobby**: A premium, dark-themed interface featuring high-fidelity game grids and animated hero banners.
- **Integrated Search System**: Fast, client-side search functionality to explore the game library.
- **PRO Upsell Logic**: Interactive elements (Profile, Rewards, Deposits, specific Games) are intelligently mapped to a "PRO Only" conversion screen.
- **Optimized Performance**: Stripped of heavy real-time dependencies for instant "First Contentful Paint."
- **Responsive Design**: Fully adaptive layout using Tailwind CSS, perfect for mobile-first users.

---

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Architecture**: State-based routing (No History API dependencies for better subfolder support).
- **Deployment**: Single-page ESM module architecture using Browser Import Maps.

---

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI components
│   ├── AuthModals.tsx   # Simplified Login/Signup UI
│   ├── Sidebar.tsx      # Navigation with Lite branding
│   ├── Navbar.tsx       # Header with balance and PRO shortcuts
│   ├── GameCard.tsx     # Game thumbnails with PRO redirect logic
│   └── GameSection.tsx  # Optimized horizontal scrolling containers
├── views/               # Page-level view components
│   ├── HomeView.tsx     # Main landing lobby
│   ├── SearchResultsView.tsx # Dynamic search interface
│   └── ProOnlyView.tsx  # High-conversion "Available on PRO" screen
├── constants/           # Centralized Data Layer
│   ├── games.ts         # Mock game library
│   ├── navigation.ts    # Filter and menu structures
│   └── promotions.ts    # Banner and marketing data
├── types.ts             # TypeScript interfaces
└── App.tsx              # Root state and Lite routing logic
```

---

## 🎨 Design System

- **Primary Accent**: `#3ddc84` (Neon Emerald)
- **Background**: `#0f1115` (Deep Space)
- **Secondary Surface**: `#1a1d23` (Gunmetal)
- **Typography**: Inter (Sans-serif), featuring extra-bold weights and tight tracking for a premium "PRO" aesthetic.

---

## 📋 Deployment Note
This application uses **Relative State Routing**. Unlike traditional SPAs that require server-side rewrites for deep-linking, this app can be dropped into any folder on a server (like `/v1/` or `/lite/`) and will function perfectly without additional `.htaccess` or Nginx configuration.

---

© 2024 Javal Casino. For demonstration purposes only. Full features available at [javal.ge](https://javal.ge).


casino script,crypto casino script, online casino template, online casino script,gambling templates free, react casino template, casino website template, online casino frontend, crypto casino react, betting website ui, gambling platform frontend, white label casino, react casino ui, web3 casino template, react casino template, online casino frontend, casino web app, casino ui kit, casino ui design, casino platform frontend, gambling website template, gambling ui, slot games ui, live casino frontend, betting website frontend, casino dashboard ui, casino landing page, casino web interface, react js casino, react 18 casino, react vite casino, react spa casino, react hooks casino, react components, reusable react components, react responsive layout, react dark mode, react admin panel, react frontend template, modern react template, react ui framework, casino dashboard design, casino dark theme, casino responsive design, casino mobile ui, modern casino ui, luxury casino design, gaming ui kit, gaming dashboard ui, betting ui design, vite react template, tailwind css casino, typescript react casino, react router casino, spa frontend template, modern frontend architecture, fast react app, seo friendly react app, pwa casino frontend, crypto casino template, crypto casino frontend, bitcoin casino frontend, ethereum casino ui, web3 casino template, blockchain casino frontend, metamask casino, wallet connect react, usdt casino, btc casino ui, eth casino frontend, white label casino, casino saas frontend, casino platform ui, casino startup template, casino business frontend, affiliate casino dashboard, casino crm frontend, multi tenant casino, multi language casino, i18n casino react, rtl casino support, arabic casino ui, russian casino template, georgian casino website, international casino frontend, seo optimized frontend, lighthouse optimized, fast loading react app, core web vitals optimized, production ready react app, scalable frontend template, high performance ui, online betting frontend, sports betting ui, gaming platform frontend, esports betting ui, casino games frontend, slot machine ui, roulette ui, blackjack ui, open source casino template, github react casino, free casino template, mit license react, developer friendly template, clean code react, scalable react project
