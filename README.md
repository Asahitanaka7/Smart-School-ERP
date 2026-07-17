# Smart School ERP

India's fastest-growing School ERP platform — built with React, TypeScript, Vite, and Tailwind CSS.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7** (build tool)
- **Tailwind CSS v4** (styling)
- **shadcn/ui** (component library)
- **Framer Motion** (animations)
- **Recharts** (dashboard charts)
- **Wouter** (routing)
- **Sonner** (toast notifications)

---

## Local Development

### Prerequisites

- **Node.js** v18 or higher
- **npm**, **pnpm**, or **yarn**

### Install & Run

```bash
# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server (hot reload) |
| `npm run build` | Build for production → `dist/` folder |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript type checking |

---

## Project Structure

```
smart-school-erp/
├── src/
│   ├── pages/              # Full page components
│   │   ├── LandingPage.tsx     # Marketing website
│   │   ├── AdminDashboard.tsx  # Main dashboard
│   │   ├── FeeManagement.tsx
│   │   ├── AttendancePage.tsx
│   │   ├── ExamsPage.tsx
│   │   ├── StudentPanel.tsx
│   │   ├── TeacherPanel.tsx
│   │   ├── ParentPanel.tsx
│   │   ├── TimetablePage.tsx
│   │   ├── NoticesPage.tsx
│   │   └── SettingsPage.tsx
│   ├── components/
│   │   ├── layout/             # DashboardLayout, Sidebar
│   │   └── ui/                 # shadcn/ui components
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utility functions
│   ├── App.tsx                 # Root component + routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles + CSS variables
├── public/                     # Static assets
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── vercel.json                 # Vercel deployment config
```

---

## Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your repository
4. Vercel will auto-detect Vite — click **Deploy**

No environment variables are required for deployment. The `vercel.json` already handles SPA routing.

---

## Contact / WhatsApp

All "Book a Callback" and WhatsApp buttons are pre-configured to open a chat with **+91 93117 23941**.

To change the number, search for `9311723941` in `src/pages/LandingPage.tsx` and `src/components/layout/DashboardLayout.tsx` and replace with your number.
