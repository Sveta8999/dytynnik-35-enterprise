# Cloudflare Pages Configuration
# https://developers.cloudflare.com/pages/

# This project lives inside the monorepo under `apps/web`.

# 1. Link the Cloudflare Pages project to this repo and set:
#    - Root directory: `apps/web`
#    - Build command: `pnpm --filter=web build` (this runs `npx @cloudflare/next-on-pages@1`)
#    - Build output directory: `apps/web/.vercel/output/static`
#    - Package manager: `pnpm` (this repo ships a `pnpm-lock.yaml`)

# 2. Cloudflare automatically runs `pnpm install` at the root. The workspace
#    will install `apps/web` dependencies before executing the build command.

# 3. Environment variables you can configure in the Pages Dashboard:
#    - `NODE_VERSION=20.x`
#    - `PNPM_VERSION=9.x`
#    - (Optional) `NEXT_PUBLIC_API_URL` — by default the frontend hits the stub
#      `http://localhost:4000/graphql`, but you can override it to any public API
#      you plan to add later.

# 4. This is a static export of the Next.js app, so no API server runs on Pages;
#    it simply serves the generated HTML/CSS/JS from `apps/web/out`.

# 5. Once deployed, the site will be accessible under your Cloudflare Pages URL
#    (for example `dytynnik-web.pages.dev`). You can also map a custom domain
#    from the Pages dashboard.
