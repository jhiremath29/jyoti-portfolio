# Jyoti Hiremath — Portfolio

A React + Vite single-page portfolio built for AI/ECE internship and job applications.

## Run it locally

This project was built without running `npm install` in the build environment
(no network access there), so please run these on your own machine:

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build a production version:

```bash
npm run build
```

This outputs a static site to `dist/`, which can be deployed to Vercel, Netlify,
GitHub Pages, or any static host.

## Project structure

```
src/
  data/content.js     ← All real text content lives here. Edit this file to
                          update anything on the site — you shouldn't need to
                          touch the component files for text changes.
  components/          ← One component per section (Hero, About, Education,
                          Projects, Internship, Skills, Contact, Nav, Footer)
  App.jsx               ← Page shell + scroll-tracking for the nav
  index.css             ← All styling (design tokens at the top of the file)
public/
  resume.pdf             ← Your uploaded resume, wired to the "Download Resume" buttons
```

## Pre-launch checklist (do NOT deploy until these are resolved)

- [ ] **GitHub repository links** — none of the three projects have a linked
      repo yet. Push the code and add the URLs in `src/data/content.js`
      (`repoStatus` field for each project in the `projects` array).
- [ ] **LinkedIn URL** — add your full profile URL to `profile.linkedin` in
      `src/data/content.js`.
- [ ] **GitHub profile URL** — add it to `profile.github` in the same file.
- [ ] **Retinal Eye Disease Detection project** — currently shown as
      "In Progress" with no dataset, architecture, or results, per your
      instructions. Update the `retinal-detection` entry in `content.js`
      once those details are confirmed.
- [ ] **Color restoration project** — Kaggle dataset name, architecture
      details, and evaluation results are still pending. Update the
      `color-restoration` entry once confirmed.
- [ ] **Phone number** — currently NOT shown publicly on the site (only in
      the downloadable resume PDF), as a spam-prevention default. If you'd
      rather display it directly, add it to the Contact section.
- [ ] **Replace `public/resume.pdf`** if you update your resume — the
      filename must stay `resume.pdf`, or update the reference in
      `profile.resumeFile`.

## Design notes

- Palette and layout are inspired by engineering schematics/PCB drawings
  (blueprint paper background, ink, copper-trace accent, phosphor-teal
  accent) to reflect the ECE → AI/deep learning trajectory.
- The vertical nav on desktop is a literal "signal rail" — a trace line
  with nodes per section, echoing a schematic net line.
- The hero animation draws a sine wave that resolves into a small neural
  network graph, visualizing the same ECE → AI narrative.
- Fully responsive: the desktop rail collapses into a simple dropdown menu
  on narrower screens (<900px).
