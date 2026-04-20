# Landing Page - gakuse.ai

Main landing page for the gakuse.ai platform.

## Features

- **Hero Section**: Engaging hero with animations
- **Feature Highlights**: Platform features showcase
- **Service Overview**: Portfolio, Learn, Social services
- **CTA Sections**: Call-to-action for user engagement

## Tech Stack

- **Framework**: Next.js 15.5.9 (App Router)
- **Language**: TypeScript 5.7.2
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 10.16
- **Database**: Supabase (via @gakuse/database)
- **Auth**: Supabase Auth (via @gakuse/auth)

## Development

```bash
# Install dependencies (from monorepo root)
pnpm install

# Run dev server (default port 3000)
pnpm --filter landing dev

# Build
pnpm --filter landing build

# Type check
pnpm --filter landing type-check

# Lint
pnpm --filter landing lint
```

## Project Structure

```
apps/landing/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Main landing page
│   └── layout.tsx    # Root layout
├── components/       # Landing page components
│   └── lp/          # LP-specific sections
└── public/          # Static assets
```

## Environment Variables

This app requires the following environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://gakuse.ai
```

## Deployment

### Vercel Deployment (Recommended)

This app is configured for deployment on Vercel at the main domain `gakuse.ai`.

#### Setup Steps:

1. **Connect to Vercel**
   - Import your repository to Vercel
   - Select this app from the monorepo

2. **Configure Root Directory**
   - Set **Root Directory** to: `apps/landing`

3. **Configure Build Settings**
   - **Framework Preset**: Next.js
   - **Build Command**: `cd ../.. && pnpm install && pnpm --filter landing build`
   - **Output Directory**: `.next`
   - **Install Command**: `pnpm install`

4. **Set Environment Variables**
   Add the following environment variables in Vercel dashboard:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_SITE_URL=https://gakuse.ai
   ```

5. **Configure Domain**
   - Add custom domain: `gakuse.ai`
   - Configure DNS records as instructed by Vercel

6. **Deploy**
   - Click "Deploy"
   - Vercel will automatically deploy on every push to main branch

#### Production URL
- Main: `https://gakuse.ai`

## License

MIT
# Test
# Test CI
