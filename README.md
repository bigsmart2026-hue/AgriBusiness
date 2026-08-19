# AgriBusiness

An E-commerce / Farm Management platform built with React, Vite, and Tailwind CSS. It combines a public storefront (shop, cart, checkout, order tracking) with a role-based admin dashboard for managing a farm business: products, inventory, livestock, fish farm, dogs, egg production, sales, expenses, deliveries, customers, and staff.

## Features

- Public storefront with product catalog, product details, cart, checkout, and order confirmation.
- Customer accounts with order history and live order tracking.
- Role-based admin dashboard (Super Admin, Farm Manager, Inventory Manager, Sales Staff, Accountant, Delivery Staff).
- Farm management modules for livestock, fish farm, dogs, and egg production.
- Inventory, product, order, sales, expense, delivery, customer, and reporting modules.
- Notification center and audit-friendly settings.
- Firebase Authentication + Firestore backend with security rules.
- Theming with light/dark mode and MUI + Tailwind CSS styling.

## Tech Stack

- React 19 + Vite 8
- React Router 7
- Zustand (state management)
- Firebase (Authentication + Firestore)
- Tailwind CSS 4 + MUI 7 + Emotion
- Framer Motion (animations)
- Lucide React (icons)
- Oxlint (linting)

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- A Firebase project (Authentication + Firestore)

### Installation

```bash
# Install dependencies
npm install

# Copy the environment template and fill in your Firebase credentials
copy .env.example .env

# Start the dev server
npm run dev
```

The app will be served at `http://localhost:5173` (hosts on your LAN as well).

### Environment Variables

Create a `.env` file in the project root with your Firebase config values:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id

# Set to "true" to use the Firebase emulators (auth on :9099, firestore on :8080)
VITE_EMULATOR=false
```

> The `.env` file is git-ignored and must never be committed. Use `.env.example` as the reference template.

### Available Scripts

| Script           | Description                              |
| ---------------- | ---------------------------------------- |
| `npm run dev`    | Start the Vite dev server                |
| `npm run build`  | Build the app for production             |
| `npm run preview`| Preview the production build locally     |
| `npm run lint`   | Run the Oxlint linter                    |

### Firestore Security Rules

Deploy the rules in `firestore.rules` to your Firebase project:

```bash
firebase deploy --only firestore:rules
```

## Project Structure

```
├── public/                 # Static assets (images, icons)
├── src/
│   ├── components/         # UI components (atoms, molecules, layout, ui)
│   ├── data/               # Static site data (home, shop)
│   ├── hooks/              # Custom React hooks
│   ├── images/             # App images (logo)
│   ├── lib/                # Firebase config, roles, formatting, seed data
│   ├── pages/              # Route-level pages (public + admin)
│   ├── services/           # Firebase service layer (products, orders, etc.)
│   ├── store/              # Zustand stores
│   └── themes/             # CSS tokens + light/dark themes
├── firestore.rules         # Firestore security rules
└── vite.config.js          # Vite configuration
```

## Roles

| Role                | Access                                              |
| ------------------- | --------------------------------------------------- |
| Super Admin         | Full access, user management, settings              |
| Farm Manager        | Livestock, fish farm, dogs, egg production, ops     |
| Inventory Manager   | Products and inventory                              |
| Sales Staff         | Orders, customers, sales                            |
| Accountant          | Expenses and reports                                |
| Delivery Staff      | Deliveries                                          |
| Customer            | Storefront, orders, order tracking                  |

## Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a pull request.

## License

This project is private and for internal use.