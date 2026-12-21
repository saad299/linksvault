# LinksVault (`link_vault/`)

Stop losing links you actually need. **LinksVault** is a free, full-stack link manager that lets you paste any URL, automatically fetch its metadata, organize it with tags, and find it again in seconds.

![Status: Work in Progress](https://img.shields.io/badge/status-work%20in%20progress-c8f04a?style=flat-square&labelColor=0b0b0b)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)

> **Note:** LinksVault is actively under development. The landing page, auth screens, database schemas, and initial app structure are in place, while the dashboard, metadata fetcher, and auth/CRUD wiring are still being built.

---

## Overview

LinksVault is designed as a minimal, hosted SaaS web app (planned for deployment on **Vercel**) where anyone can create a free account and keep their bookmarks in one clean, searchable place—no more digging through browser bookmark folders or old chat threads.

## Features

Core features planned for the initial release:

- **Auto-fetched metadata** — Paste any URL and automatically pull its title, description, and preview image via Open Graph scraping (`/api/fetch-og`).
- **Flexible tagging** — Categorize saved links with tags and browse dedicated tag views (`/tag/[tagname]`).
- **Fast search & filtering** — Quickly locate saved links from the dashboard without endless scrolling.
- **Full link management** — Create, edit, and delete links effortlessly using Next.js Server Actions.
- **Flexible authentication** — Sign in with **Google**, **GitHub**, or **email and password** (`next-auth` + `bcrypt`).

## Tech Stack

| Layer          | Technology                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Framework      | [Next.js 16](https://nextjs.org) (App Router, React 19)                                                                      |
| Language       | [TypeScript 5](https://www.typescriptlang.org)                                                                               |
| Styling & UI   | [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) (Radix UI), [Hugeicons](https://hugeicons.com) |
| Database       | [MongoDB](https://www.mongodb.com) with [Mongoose 9](https://mongoosejs.com)                                                 |
| Authentication | [NextAuth.js v4](https://next-auth.js.org) & `bcrypt`                                                                        |
| Deployment     | [Vercel](https://vercel.com) (planned)                                                                                       |

## Getting Started

### Prerequisites

- **Node.js** 20+ and **npm** (or another Node package manager)
- A **MongoDB** connection string (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- OAuth credentials for **Google** and **GitHub** (optional until auth wiring is complete, required for OAuth sign-in)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/saad299/link_vault.git
   cd link_vault
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the project root with the following variables:

   ```env
   # Database
   MONGODB_URI=your_mongodb_connection_string

   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret

   # OAuth Providers
   GOOGLE_ID=your_google_client_id
   GOOGLE_SECRET=your_google_client_secret
   GITHUB_ID=your_github_client_id
   GITHUB_SECRET=your_github_client_secret
   ```

   > **Tip:** Generate `NEXTAUTH_SECRET` with `openssl rand -base64 32`.
   >
   > Note: `app/api/auth/[...nextauth]/route.ts` currently also scaffolds an `EmailProvider` referencing `MAIL_SEREVER` (typo in the draft code). This is expected to be replaced or cleaned up as email/password credentials auth is wired in.

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command         | Description                                 |
| --------------- | ------------------------------------------- |
| `npm run dev`   | Starts the local Next.js development server |
| `npm run build` | Builds the application for production       |
| `npm run start` | Runs the built production server            |
| `npm run lint`  | Runs ESLint across the codebase             |

## Project Structure

```text
LinksVault/
├── app/
│   ├── actions/
│   │   ├── auth.ts                  # Auth server actions (planned)
│   │   └── links.ts                 # Link CRUD server actions (planned)
│   ├── add/page.tsx                 # Add a new link page (stub)
│   ├── api/
│   │   ├── auth/[...nextauth]/      # NextAuth API route handler
│   │   └── fetch-og/route.ts        # Open Graph metadata fetcher (planned)
│   ├── dashboard/
│   │   ├── error.tsx                # Dashboard error boundary
│   │   ├── layout.tsx               # Dashboard layout (stub)
│   │   ├── loading.tsx              # Dashboard loading state (stub)
│   │   └── page.tsx                 # Main link vault dashboard (stub)
│   ├── login/page.tsx               # Login page UI
│   ├── signup/page.tsx              # Sign-up page UI
│   ├── tag/[tagname]/page.tsx       # Filtered links by tag (stub)
│   ├── layout.tsx                   # Root layout & fonts
│   ├── not-found.tsx                # 404 page (stub)
│   └── page.tsx                     # Landing page
├── components/
│   ├── ui/                          # shadcn/ui primitives
│   ├── LinkCard.tsx                 # Saved link card component (stub)
│   ├── Navbar.tsx                   # App navigation bar (WIP)
│   └── TagPil.tsx                   # Tag pill component (stub)
├── lib/
│   ├── auth.ts                      # Auth helpers/config (planned)
│   ├── mongodb.ts                   # Mongoose connection helper
│   └── utils.ts                     # Utility helpers (cn)
└── models/
    ├── Link.ts                      # Mongoose Link schema
    └── User.ts                      # Mongoose User schema
```

## Roadmap

- [x] Project setup with Next.js 16, Tailwind CSS 4, shadcn/ui, and TypeScript
- [x] Landing page UI
- [x] Login and sign-up page UIs
- [x] MongoDB connection helper & Mongoose schemas (`User`, `Link`)
- [x] Dashboard error boundary (`app/dashboard/error.tsx`)
- [ ] Finish authentication (Google & GitHub OAuth + email/password credentials with `bcrypt`)
- [ ] Build Open Graph metadata fetcher (`app/api/fetch-og/route.ts`)
- [ ] Implement link CRUD Server Actions (save, edit, delete)
- [ ] Build dashboard, add-link page, `LinkCard`, `TagPil`, and `Navbar`
- [ ] Implement search and tag filtering (`/tag/[tagname]`)
- [ ] Update app metadata (`app/layout.tsx`) and `not-found.tsx`
- [ ] Production deployment on Vercel

## Contributing

Contributions are welcome! Since the project is still in early development, feel free to open an issue first to discuss any larger changes or features you'd like to help build.

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Commit your changes (`git commit -m "feat: describe your change"`)
4. Push to your branch (`git push origin feat/your-feature`)
5. Open a Pull Request

Please run `npm run lint` and verify the app builds before submitting a PR.

## License

This project is licensed under the [MIT License](LICENSE).
