# Conie Lariego — Developer Portfolio

Personal developer portfolio of **Conie Besinan Lariego**, a BS Computer Engineering student at Cebu Technological University–Danao Campus (DOST-SEI Scholar & Consistent Dean’s Lister) specializing in **Full-Stack Web Development**, **Quality Assurance**, and **Data Analytics**.

It showcases featured web applications (**Book&Go**, **LifeLeads**, **RecipeBook**, **BookEase**), the ongoing **Semilator** Computer Vision & IoT capstone project, internship & leadership experience, certifications, and downloadable resume in a responsive light/dark editorial interface.

---

## Live Links

- **Live Deployed Website (Vercel):** [https://your-portfolio-url.vercel.app] (https://portfolio-one-pink-62.vercel.app/)
- **GitHub Repository:** [https://github.com/Coniebl/portfolio](https://github.com/Coniebl/portfolio)

---

## Technologies Used

- **Framework:** Next.js 16 (App Router & Turbopack)
- **Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Custom CSS with light/dark editorial theme tokens & Tailwind CSS v4
- **Typography:** Google Fonts (`Cormorant Garamond` & `Manrope`)
- **Linting:** ESLint 9 (`eslint-config-next`)
- **Deployment:** Vercel

---

## Key Features

- **Light & Dark Editorial Theme:** Smooth theme toggle with persisted user preference and custom gold cursor accent.
- **Interactive Projects & Case Studies:** 4 featured web applications with brand logos, live demos, GitHub links, and full case study pages, plus a dedicated **Semilator** ongoing capstone spotlight with photo gallery.
- **Experience & Interactive Recognitions:** Timeline covering education, leadership, Lifewood Data Technology internship, and capstone work, plus hoverable/expandable recognition photo cards.
- **Achievements & Certifications Showcase:** Paginated certificate fan (4 per page) with real certificate scans, click-to-expand lightbox viewer, and an auto-resetting workshops & trainings spotlight carousel.
- **Resume & Contact:** Direct PDF resume download, one-click email copy, and social links.

---

## Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Coniebl/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**
   Visit [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```text
portfolio/
├── app/
│   ├── globals.css        # Editorial light/dark styling & responsive layout
│   ├── icon.png           # Custom CL browser tab favicon
│   ├── layout.tsx         # Root layout, fonts, SEO & OpenGraph metadata
│   └── page.tsx           # Interactive single-page portfolio & case studies
├── data/
│   └── portfolio.ts       # Centralized profile, projects, capstone, certificates & trainings data
└── public/
    ├── certificates/      # Scanned certification images
    ├── projects/          # Project logos, live previews & Semilator capstone photos
    ├── recognitions/      # Dean's Lister, DOST Scholar & Student Leader photos
    ├── trainings/         # Workshop & seminar event photos
    └── Conie-Lariego-Resume.pdf
```

---

## Screenshots

| Book&Go | LifeLeads |
| :---: | :---: |
| ![Book&Go Preview](./public/projects/bookandgo-preview.png) | ![LifeLeads Preview](./public/projects/lifeleads-preview.png) |

| RecipeBook | BookEase |
| :---: | :---: |
| ![RecipeBook Preview](./public/projects/recipebook-preview.png) | ![BookEase Preview](./public/projects/bookease-preview.png) |
