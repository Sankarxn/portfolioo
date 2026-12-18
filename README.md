# Sankaran — Personal Developer Portfolio

A single-page personal portfolio built with **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Sections

1. Sticky blurred Navigation Bar with active section tracking & responsive mobile menu
2. Minimal Hero Section with freelance availability badge, CTAs & social links
3. Sales-focused About Me section highlighting B.Com Finance (Kannur University) & internship experience
4. Responsive 5-card Services Bento Grid (clicking **Inquire** pre-selects that service in the WhatsApp Contact section)
5. Featured **ResortHub** MERN Stack project with Desktop & Mobile preview
6. Skills & Technologies showcase with vector brand icons
7. Experience & Education vertical timeline
8. 4-Step Working Process
9. SEO-structured FAQ accordion with dynamic `FAQPage` JSON-LD schema
10. Direct WhatsApp Contact section with topic quick-picks, email copy/mailto & social links
11. Minimal Footer with Back-to-Top button

---

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally in Development

```bash
npm run dev
```

### 3. Build for Production

```bash
npm run build
npm run preview
```

---

## Updating Content & Project Links

All profile details, services, FAQs, and projects live in **`src/data/portfolioData.js`**:

- **ResortHub Links**: Add `liveDemoUrl` and `githubUrl` in `projectsData` when deployed.
- **Resume (Optional)**: Place your PDF in `public/Sankaran-Resume.pdf` and set `resumeUrl: '/Sankaran-Resume.pdf'`.
- **Open Graph Deployment Tags**: Uncomment and set `og:url` and `og:image` in `index.html` with your live domain.
