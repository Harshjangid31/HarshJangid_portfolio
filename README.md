# Harsh Jangid — Portfolio

A responsive Obsidian & Champagne Gold portfolio for Harsh Jangid, a UI/UX designer and frontend developer in Jaipur. Built with React, TypeScript, Vite, Tailwind CSS, and Web3Forms.

The site includes About, Resume, Skills, Projects, Certifications, and Contact. Visitors can switch between dark and light themes, download Harsh’s résumé, filter projects, and preview certificates. Certificates added through the UI are stored in memory and reset on reload.

## Development

```sh
pnpm install
pnpm dev
pnpm exec tsc --noEmit
pnpm build
```

The Contact form submits directly to Web3Forms using a public form access key. No application server or database is required. After deployment, send a test message from the public site to verify delivery.

## Deployment

Deploy the `dist/` directory. The build includes the compiled app, the assets it references, and `robots.txt`; it does not copy raw source, documentation, or unused legacy assets. Public production builds allow indexing, while development-mode previews do not.

Update the site title, description, favicon, and indexing preference in `.figma/make/site.json`.
