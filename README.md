# Shivakumar H — Personal Portfolio

A production-quality developer portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## ✅ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Contact form | Formspree |
| Deployment | Vercel |

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
cd portfolio
npm install
```

### 2. Configure environment variables

Copy `.env.local` and fill in your Formspree ID:

```bash
# .env.local
NEXT_PUBLIC_FORMSPREE_ID=your_form_id_here
```

**How to get a Formspree ID:**
1. Sign up at [formspree.io](https://formspree.io) (free)
2. Create a new form
3. Copy the form ID from the endpoint URL (e.g. `https://formspree.io/f/abcde123` → ID is `abcde123`)

### 3. Add your profile photo

Replace the placeholder:
```
public/profile.jpg
```
Recommended: square image, minimum 400×400px.

### 4. Add your resume

Replace the placeholder:
```
public/resume.pdf
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Build & Deploy

### Production build

```bash
npm run build
npm run start
```

### Deploy to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Set your environment variable `NEXT_PUBLIC_FORMSPREE_ID` in Vercel project settings
4. Vercel auto-deploys on every push to `main`

---

## 🗂 Project Structure

```
portfolio/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx        # Responsive sticky navigation
│   │   ├── Hero.tsx          # Hero section with profile image
│   │   ├── About.tsx         # About me section
│   │   ├── Skills.tsx        # Technical skills grid
│   │   ├── Projects.tsx      # Featured project cards
│   │   ├── Experience.tsx    # Internship timeline
│   │   ├── GitHubSection.tsx # Live GitHub repos + fallback
│   │   ├── Contact.tsx       # Contact form + Formspree
│   │   └── Footer.tsx        # Footer with links
│   ├── globals.css           # Global styles & design tokens
│   ├── layout.tsx            # Root layout + SEO metadata
│   └── page.tsx              # Main page composition
├── public/
│   ├── profile.jpg           # ← Replace with your photo
│   └── resume.pdf            # ← Replace with your actual PDF
├── .env.local                # Environment variables (not committed)
└── README.md
```

---

## 🎨 Updating Content

All content is in the component files — no CMS needed.

| What to update | File |
|----------------|------|
| Personal info, tagline | `app/components/Hero.tsx` |
| About text | `app/components/About.tsx` |
| Skills | `app/components/Skills.tsx` |
| Projects | `app/components/Projects.tsx` |
| Internship | `app/components/Experience.tsx` |
| Social links | `app/components/Footer.tsx` |
| SEO metadata | `app/layout.tsx` |

---

## 📄 License

Personal portfolio — all rights reserved by Shivakumar H.
