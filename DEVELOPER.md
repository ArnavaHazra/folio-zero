# Developer Guide

Technical documentation for developing and extending the portfolio.

## Architecture

```
apps/web/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (public)/           # Public pages (about, blog, etc.)
│   │   ├── admin/              # Admin panel
│   │   ├── api/                # API routes
│   │   └── layout.tsx          # Root layout
│   ├── components/
│   │   ├── admin/              # Admin components
│   │   ├── layout/             # Layout components
│   │   ├── pages/              # Page-specific components
│   │   ├── sections/           # Homepage sections
│   │   └── ui/                 # Reusable UI components
│   ├── lib/
│   │   ├── db/                 # Database connections
│   │   └── services/           # Business logic
│   ├── styles/                 # Global styles
│   └── types/                  # TypeScript declarations
```

## Environment Setup

### MongoDB

Option 1: MongoDB Atlas (recommended for production)
- Create free cluster at mongodb.com/atlas
- Get connection string

Option 2: Local Docker
```bash
docker run -d -p 27017:27017 --name mongodb mongo:7
```

### Redis

Option 1: Upstash (recommended for production)
- Create free database at upstash.com
- Get REST URL

Option 2: Local Docker
```bash
docker run -d -p 6379:6379 --name redis redis:7
```

### Initial Admin Setup

Create admin user in MongoDB:

```javascript
db.users.insertOne({
  email: "admin@example.com",
  passwordHash: "<bcrypt hash>",
  displayName: "Admin",
  status: "offline",
  lastSeen: new Date(),
  preferences: { theme: "earth", darkMode: false },
  createdAt: new Date(),
  updatedAt: new Date()
})
```

## Theme System

Themes are defined in `apps/web/src/styles/globals.css` using CSS variables.

### Adding a New Theme

1. Add CSS variables in globals.css:

```css
[data-theme="mytheme"] {
  --color-primary: #hexvalue;
  --color-primary-foreground: #hexvalue;
  /* ... other colors */
}
```

2. Add dark mode variant:

```css
[data-theme="mytheme"].dark {
  /* dark mode colors */
}
```

3. Update theme options in:
   - `src/components/providers.tsx`
   - `src/components/ui/CommandPalette.tsx`
   - `src/components/layout/FloatingDock.tsx`

## Blog System

Posts are stored in MongoDB with markdown content.

### Creating Posts

1. Admin panel: `/admin/posts/new`
2. API: POST `/api/admin/posts`
3. Direct DB insert

### Post Schema

```typescript
{
  title: string,
  slug: string,
  excerpt: string,
  content: string,      // Markdown
  tags: string[],
  category: 'tutorial' | 'personal' | 'tip' | 'project',
  status: 'draft' | 'published' | 'private',
  readTime: number,
  likes: number,
  views: number,
  isLong: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## API Architecture

Routes follow service layer pattern:

```
Route Handler → Controller → Service → Database
```

### Example: Get Posts

```typescript
// Route: /api/posts
import { PostService } from '@/lib/services/post.service';

export async function GET() {
  const posts = await PostService.getPublishedPosts();
  return Response.json({ posts });
}
```

### Adding New API

1. Create service in `lib/services/`
2. Create route in `app/api/`
3. Add schema in `lib/db/schemas.ts`

## Caching

Redis is used for:
- Feed caching (5 min TTL)
- Analytics counters
- Live user tracking

### Cache Keys

```
posts:published:{limit}:{skip}  - Post lists
post:{slug}                      - Single posts
pageviews:total                  - Total page views
pageviews:{date}                 - Daily page views
visitors:total                   - Total visitors
visitors:{date}                  - Daily visitors
likes:total                      - Total likes
```

### Invalidation

```typescript
import { invalidateCache } from '@/lib/db/redis';
await invalidateCache('posts:*');
```

## Performance

### Targets
- Lighthouse: 95+
- FCP: < 1.5s
- TTI: < 3s

### Best Practices
1. Use Server Components by default
2. Dynamic import heavy components
3. Use next/image for images
4. Enable Redis caching
5. Minimize client JS

### Code Splitting

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />
});
```

## Scaling

### Current: Monolith
- All in Next.js
- Single database
- Vercel hosting

### Future: Microservices
1. Extract API to Express/Go service
2. Add message queue (Redis Streams/RabbitMQ)
3. Separate analytics service
4. CDN for static assets
5. Database replication

### Database Indexes

```javascript
// Recommended indexes
db.posts.createIndex({ slug: 1 }, { unique: true })
db.posts.createIndex({ status: 1, createdAt: -1 })
db.posts.createIndex({ tags: 1 })
db.analytics.createIndex({ type: 1, createdAt: -1 })
db.analytics.createIndex({ ipHash: 1, createdAt: -1 })
```

## Security

- Admin routes protected via middleware
- Passwords hashed with bcrypt
- IPs hashed for privacy
- No secrets in code
- HTTPS only in production
- CSP headers (configure in next.config)

## Testing

```bash
# Type check
pnpm typecheck

# Lint
pnpm lint

# Build verification
pnpm build
```

## Troubleshooting

### Hydration Errors
- Ensure client components use 'use client'
- Use mounted state for client-only rendering
- Check for date/random value mismatches

### Redis Connection
- Check REDIS_URL format
- Verify Redis is running
- Check firewall rules

### MongoDB Connection
- Verify MONGODB_URI
- Check IP whitelist on Atlas
- Ensure database exists
