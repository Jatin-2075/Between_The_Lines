# Between the Lines intro page

A scroll-through intro page (React + TypeScript + Vite) for Between the Lines: an assistant that helps people who find tone hard to read tell whether someone is joking, showing off, sarcastic or serious. Sections: problem, what we will build, how it works, a simulated preview and why it matters.

## Run
    npm install
    npm run dev

Open the address Vite prints (usually http://localhost:5173).

## Edit
- Name, tagline, GitHub link and team name: src/config.ts
- Sample lines used in the preview: src/data.ts (this is simulated, not model output)
- Section text: src/components/

## Deploy
    npm run build
Upload the `dist` folder to Vercel, Netlify or GitHub Pages and use that link as the Demo link in your submission.
