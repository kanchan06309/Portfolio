# Kanchan Uikey — Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide React.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Make it yours (all edits live in `src/data/`)

| What | Where |
|---|---|
| Email, GitHub, LinkedIn, LeetCode, availability badge | `src/data/site.js` |
| Skills (add/remove/reorder) | `src/data/skills.js` |
| Projects, GitHub + demo links, screenshots | `src/data/projects.js` |
| Experience timeline | `src/data/experience.js` |

Empty links are **hidden or shown as "soon"**, so nothing on the page is ever a dead link.

### Resume
Put your PDF at `public/resume.pdf` (or change `resumePath` in `site.js`). The site detects the file automatically. Until it exists, the resume buttons show a disabled "coming soon" state.

### Project screenshots
Each project shows a built-in illustration. To use a real screenshot, drop it in `public/projects/` and set `image: './projects/your-file.png'`.

### Contact form (real email delivery)
1. Get a free access key at https://web3forms.com (enter the email where you want messages).
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=your-key`.
3. When you deploy (Vercel, Netlify, Render), add the same variable in the host's environment settings.

Success is shown **only** when Web3Forms confirms delivery. With no key, the form opens the visitor's email app addressed to `site.email`. If that is empty too, the form says it isn't connected yet.

### Icons
Brand logos come from `react-icons/si` (Simple Icons) and are registered in `src/components/Icon.jsx`. To add a new brand or Lucide icon, import it there and add it to the map.

## Deploy
Any static host works. For example, Vercel: import the repo, set the framework to Vite, and add `VITE_WEB3FORMS_KEY`.
