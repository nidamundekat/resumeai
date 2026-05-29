# ResumeAI – AI-Powered Resume Builder

A production-quality, fully responsive resume builder with **Google Gemini AI** integration, **3 premium templates**, real-time live preview, PDF export, dark mode, and theme colour customisation.

---

## ✨ Features

| Feature | Details |
|---|---|
| **AI Content Generation** | Gemini 1.5 Flash generates professional summaries & objectives |
| **3 Premium Templates** | Modern, Minimal, Professional – switch instantly |
| **Live Preview** | Split-screen editor with real-time rendering |
| **PDF Export** | A4-formatted, print-ready via html2canvas + jsPDF |
| **Dark / Light Mode** | Persisted to localStorage |
| **5 Theme Colours** | Sky, Emerald, Violet, Rose, Amber |
| **Profile Photo Upload** | JPEG/PNG, ≤ 2 MB, base64-embedded |
| **Form Sections** | Personal, Education, Experience, Skills, Projects, Certifications, Languages |
| **Toast Notifications** | Success, error, info, warning |
| **Fully Responsive** | Mobile → tablet → desktop |
| **Vercel-Ready** | `vercel.json` included for SPA routing |

---

## 🗂 Project Structure

```
resumeai/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                   # Static assets (images, SVGs)
│   ├── components/
│   │   ├── forms/
│   │   │   ├── PersonalForm.jsx
│   │   │   ├── EducationForm.jsx
│   │   │   ├── ExperienceForm.jsx
│   │   │   ├── SkillsForm.jsx
│   │   │   ├── ProjectsForm.jsx
│   │   │   ├── CertLangForm.jsx
│   │   │   └── AIGeneratorForm.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── preview/
│   │   │   └── ResumePreview.jsx
│   │   ├── templates/
│   │   │   ├── ModernTemplate.jsx
│   │   │   ├── MinimalTemplate.jsx
│   │   │   └── ProfessionalTemplate.jsx
│   │   └── ui/
│   │       └── FormElements.jsx
│   ├── context/
│   │   ├── ResumeContext.jsx
│   │   ├── DarkModeContext.jsx
│   │   └── ToastContext.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useDebounce.js
│   │   └── usePDFExport.js
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── BuilderPage.jsx
│   │   └── TemplatesPage.jsx
│   ├── utils/
│   │   ├── gemini.js
│   │   ├── pdfExport.js
│   │   └── helpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 🚀 Local Setup (Step-by-Step)

### Prerequisites

- **Node.js** v18 or higher — [download here](https://nodejs.org)
- **npm** v9+ (bundled with Node) or **pnpm** / **yarn**

Verify your Node version:
```bash
node -v   # should print v18.x.x or higher
npm -v    # should print 9.x.x or higher
```

---

### Step 1 – Clone / Download the project

If you have the ZIP:
```bash
unzip resumeai.zip
cd resumeai
```

Or clone from Git:
```bash
git clone https://github.com/your-username/resumeai.git
cd resumeai
```

---

### Step 2 – Install dependencies

```bash
npm install
```

This installs React, Vite, Tailwind CSS, react-router-dom, react-icons, jspdf, html2canvas, and all dev dependencies.

---

### Step 3 – Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and add your Gemini API key:
```env
VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
```

> **Without the key:** The app runs fully — only the AI Generator panel will show an error when you click "Generate with AI". All other features work without it.

---

### Step 4 – Start the development server

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

---

### Step 5 – Build for production (optional)

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 🔑 Getting a Gemini API Key

1. Visit [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API key"**
4. Copy the key and paste it into your `.env` file:
   ```env
   VITE_GEMINI_API_KEY=AIzaSy...your_key_here
   ```
5. Restart the dev server: `npm run dev`

> **Free tier:** Google AI Studio offers a generous free tier — no credit card required for development.

---

## ☁️ Deploying to Vercel

### Option A – Vercel CLI (recommended)

```bash
# Install Vercel CLI globally (one-time)
npm install -g vercel

# From the project root
vercel

# Follow prompts:
# - Link to existing project? No → create new
# - Project name: resumeai (or your choice)
# - Framework: Vite (auto-detected)
# - Build command: npm run build  (auto-detected)
# - Output directory: dist         (auto-detected)
```

### Option B – Vercel Dashboard (no CLI needed)

1. Push your project to **GitHub** (or GitLab / Bitbucket)
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your repository
4. Vercel auto-detects Vite — click **Deploy**

### Step – Add environment variable on Vercel

After deploying:
1. Go to your project on the Vercel dashboard
2. **Settings → Environment Variables**
3. Add:
   - **Name:** `VITE_GEMINI_API_KEY`
   - **Value:** `your_actual_api_key`
4. Click **Save** then **Redeploy**

> The `vercel.json` file already handles SPA routing so direct URL access (`/builder`, `/templates`) works correctly.

---

## 🛠 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server at localhost:5173 |
| `npm run build` | Production build → `dist/` folder |
| `npm run preview` | Preview production build locally |
| `npm run lint` | ESLint check |

---

## 🎨 Customisation

### Add a new theme colour
In `src/utils/helpers.js`, add an entry to `themeColors`:
```js
indigo: { primary: '#6366f1', light: '#eef2ff', name: 'Indigo' },
```
Then add the button in `BuilderPage.jsx` and `TemplatesPage.jsx`.

### Add a new resume section
1. Create `src/components/forms/YourForm.jsx`
2. Add the matching array key + default value in `ResumeContext.jsx → defaultResumeData`
3. Import and register in `BuilderPage.jsx → sections[]`
4. Render it in each template file

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | ^18.2 | UI framework |
| react-dom | ^18.2 | DOM rendering |
| react-router-dom | ^6.22 | Client-side routing |
| react-icons | ^5.0 | Icon library |
| jspdf | ^2.5 | PDF generation |
| html2canvas | ^1.4 | DOM → canvas capture |
| tailwindcss | ^3.4 | Utility-first CSS |
| vite | ^5.1 | Build tool / dev server |

---

## 📄 Licence

MIT — free to use, modify, and distribute.

---

## 🙏 Credits

- **Google Gemini AI** for content generation
- **Tailwind CSS** for styling
- **react-icons** for iconography
- **html2canvas + jsPDF** for PDF export
