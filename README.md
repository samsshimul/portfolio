# Sams Mohammad Shimul — Academic & Engineering Portfolio

A bilingual (`EN` / `BN`), Light/Dark blueprint-styled academic portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and a deterministic **rule-based Smart CV Builder** (ATS-safe Print-to-PDF).

## Easy Updates (No Coding Required)

All of your personal info, CGPA, projects, leadership roles, and certificates live in **one single file**:

`src/data/cv-data.json`

To update your CGPA, add a new certificate, or change a link later:
1. Open your GitHub repository (`samsshimul/portfolio`).
2. Click `src` → `data` → `cv-data.json`.
3. Click the **pencil icon** (Edit this file).
4. Make your text edit and click **Commit changes**.
5. Vercel automatically rebuilds and updates your live website in ~1 minute.

## Optional: Contact Form Endpoint

By default, the Contact form prepares a clean pre-filled email in the visitor's email app (and shows a copy-email button). If you want direct inbox delivery with zero backend code:
1. Create a free key at [Web3Forms](https://web3forms.com/) using `shimulmade2010@gmail.com`.
2. In Vercel → **Settings → Environment Variables**, add:
   - Name: `NEXT_PUBLIC_WEB3FORMS_KEY`
   - Value: your access key
3. Redeploy.

## Optional: Adding Certificate Preview Images

Drop watermarked `.webp` or `.png` images inside `public/certificates/`, then update that certificate's `previewImage` path in `src/data/cv-data.json` (for example: `"/certificates/learnlab-watermarked.webp"`).

## Local Commands (Optional)

```bash
npm install
npm run dev
npm run build
```
