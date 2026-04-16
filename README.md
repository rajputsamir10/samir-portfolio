# Samir Singh Portfolio

Portfolio website built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

Theme direction: Discipline Meets Innovation.

Primary palette:
- Green: #3F5A34
- Black: #0D0F0D
- Brown: #7A4C2C

## Tech stack

- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- Framer Motion
- GSAP ScrollTrigger
- React Icons
- Three.js stack (prepared for future beret.glb integration)

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Add environment values:

```bash
cp .env.example .env.local
```

3. Add required image assets:

- public/assets/beret.png
- public/assets/profile.jpg (optional)
- public/assets/projects/* (optional)

4. Start development server:

```bash
npm run dev
```

5. Build and verify:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
app/
	layout.tsx
	page.tsx
	globals.css
components/
	Navbar.tsx
	Hero.tsx
	About.tsx
	NCCJourney.tsx
	Experience.tsx
	Leadership.tsx
	Skills.tsx
	Projects.tsx
	Achievements.tsx
	Contact.tsx
	Footer.tsx
	beret/
		BeretScene.tsx
		BeretImage.tsx
		Beret3D.tsx
hooks/
	useScrollProgress.ts
	useMouseParallax.ts
	useInView.ts
lib/
	animations.ts
	scrollAnimations.ts
	siteData.ts
	utils.ts
types/
	index.ts
public/
	assets/
	models/
```

## Beret animation system

- Current implementation: image-based animated beret at public/assets/beret.png
- Scroll behavior:
	- Moves down the page
	- Rotates continuously
	- Scales at key progress points
	- Adds subtle mouse parallax
- Section transitions: GSAP ScrollTrigger hooks in lib/scrollAnimations.ts

## Future 3D upgrade

1. Place beret.glb in public/models/
2. Implement canvas scene in components/beret/Beret3D.tsx
3. Switch scene usage in components/beret/BeretScene.tsx

## Deployment

Use the deployment runbook in DEPLOYMENT.md.

For Vercel:

```bash
npx vercel deploy --prod
```
