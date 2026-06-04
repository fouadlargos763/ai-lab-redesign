# AI Lab Redesign

Standalone production project for the redesigned AI Lab website.

The original website and existing production deployment are not modified by this project. Deploy this folder as a separate Vercel project to receive a new preview and production URL.

## Project Structure

```text
ai-lab-redesign/
  index.html          # Source HTML/CSS/JS for the redesigned site
  package.json        # Local and production scripts
  vercel.json         # Vercel production configuration
  scripts/
    build.mjs         # Verifies and exports to dist/
    verify.mjs        # Static integrity checks
    serve.mjs         # Dependency-free local preview server
```

## Local Development

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:4174/
```

## Production Build

```bash
npm run build
npm run preview
```

The build output is created in `dist/`.

## Deploying To A New Vercel URL

1. Create a new Vercel project.
2. Set the project root to this `ai-lab-redesign` folder.
3. Keep the framework preset as `Other`.
4. Use the included settings from `vercel.json`:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy.

This creates a separate deployment and does not affect the original website.
