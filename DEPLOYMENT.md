# Deployment Guide

## 1. Pre-deployment checks

Run these commands locally:

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

## 2. Configure environment variables

Copy .env.example values into your deployment provider environment settings.

Required:
- NEXT_PUBLIC_RESUME_URL

Optional:
- NEXT_PUBLIC_FORMSPREE_ENDPOINT

## 3. Deploy to Vercel

```bash
npx vercel deploy --prod
```

## 4. Post-deployment checklist

- Verify section scrolling and navbar links
- Verify beret animation on desktop
- Verify contact form behavior
- Check Lighthouse for performance and accessibility
- Replace placeholder links with real GitHub/Live URLs

## 5. 3D beret migration

When ready:
1. Place beret.glb in public/models/
2. Implement 3D scene in components/beret/Beret3D.tsx
3. Swap BeretImage with Beret3D inside components/beret/BeretScene.tsx
