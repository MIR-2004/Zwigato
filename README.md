# Gourmet Motion Delivery (Epicurean Noir)

A premium MERN stack food delivery application designed with a luxury, dark-themed editorialSommelier aesthetic, utilizing a monorepo workspace managed by Turborepo.

---

## Folder Structure

The project has the following layout:

```text
food-delivery-app/
│
├── apps/
│   ├── client/                 # Premium React customer frontend
│   ├── admin/                  # Live admin control panel
│   └── server/                 # Express REST API (TypeScript + MongoDB)
│
├── packages/                   # Reusable shared workspaces
│   ├── ui/                     # Premium shared React components in Vanilla CSS
│   ├── utils/                  # Core helpers and api network wrapping
│   ├── config/                 # Base compiler and linting profiles
│   └── types/                  # Shared TypeScript data models
│
├── docs/                       # Project documentation
├── .env                        # Central configurations and database keys
├── package.json                # Workspaces configurations
├── turbo.json                  # Turborepo task pipeline definition
└── README.md                   # This instruction file
```

---

## Architectural & Design Core

This project is styled with the **Epicurean Noir** design system extracted from Gourmet Motion Delivery. It leverages **Deep Charcoal (#131313)** backgrounds for premium food contrast, **Zesty Orange (#FF6B35)** for appetising primary indicators, and **Fresh Mint (#4ECDC4)** to represent tracked deliveries and organic menu options.

### Key Features
1. **Quick Discovery Search:** A centered input element that dims background layout to focus user attention on key cuisines.
2. **Glassmorphic Cart & Checkouts:** Translucent overlay drawers providing instant summaries.
3. **Animated Delivery Flow:** Active tracking page which renders a glowing Fresh Mint path from culinary vendor to destination.
4. **Unified Type System:** Shared interfaces so server-side schemas map exactly to frontend props.

---

## Quick Start

### 1. Installation
Install root and workspace dependencies:
```bash
npm install
```

### 2. Seeding Gourmet Database
Populate your local MongoDB instance with luxurious menu details, premium food pictures, and luxury restaurants:
```bash
npm run seed
```

### 3. Launch Development Environments
Spin up client frontend, admin dashboard, and backend API simultaneously:
```bash
npm run dev
```

- **Customer Client:** `http://localhost:5173`
- **Admin Dashboard:** `http://localhost:5174`
- **API Server:** `http://localhost:5001`
