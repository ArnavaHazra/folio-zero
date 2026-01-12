# Folio Arnava

A production-grade portfolio and personal website with blog system, admin panel, and analytics.

## Tech Stack

- **Monorepo**: Turborepo + PNPM
- **Frontend**: Next.js 15 (App Router, React 19)
- **Styling**: Tailwind CSS + CSS Variables theming
- **Database**: MongoDB
- **Cache**: Redis
- **Auth**: NextAuth.js
- **Hosting**: Vercel

## Features

- Modern, responsive design with 3 color themes
- Dark/light mode support
- Blog system with markdown, tags, likes, comments
- Project showcase with filtering
- Admin panel for content management
- Real-time analytics (visitors, page views, likes)
- Command palette (Cmd+K)
- Floating dock navigation
- IP-based unique tracking

## Getting Started

### Prerequisites

- Node.js 18+
- PNPM 9+
- MongoDB instance
- Redis instance (optional for dev)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/folio-arnava.git
cd folio-arnava

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example apps/web/.env.local
```

### Environment Variables

Edit `apps/web/.env.local`:

```env
MONGODB_URI=mongodb://localhost:27017/folio_arnava
REDIS_URL=redis://localhost:6379
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=<bcrypt hash>
```

Generate password hash:

```bash
node -e "require('bcryptjs').hash('your-password', 10).then(console.log)"
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
pnpm build
```

### Deploy

Push to main branch for automatic Vercel deployment.

## Project Structure

```
├── apps/
│   └── web/              # Next.js application
├── packages/
│   ├── ui/               # Shared UI components
│   └── utils/            # Shared utilities
├── turbo.json            # Turborepo config
└── pnpm-workspace.yaml   # PNPM workspace
```

## License

MIT
