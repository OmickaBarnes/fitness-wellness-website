# FitWell Guide

**F3T2 12 Computing: Authoring a Website**

FitWell Guide is a static informational website that helps beginners learn simple fitness, wellness, and nutrition habits. It was created as an academic assignment and is designed to be hosted for free on GitHub Pages.

> **Note:** this is a static website built for a school assignment. It has no database, login system, payment system, backend, or server-side code, and the contact form does not send real messages. The website provides general information only and is not medical advice.

## Pages Included

| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Hero section, feature overview, and the purpose of the site |
| Fitness Plans | `fitness.html` | Warm-ups, a beginner weekly routine, strength and flexibility, and exercise safety |
| Wellness Tips | `wellness.html` | Sleep, stress management, daily movement, hydration, and screen breaks |
| Nutrition Guide | `nutrition.html` | Balanced meals, hydration, healthy snacks, and simple meal planning |
| Contact | `contact.html` | Accessible contact form with validation and a success message |

## Technologies Used

- **HTML5** — semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** — CSS variables, flexbox, grid, and media queries for responsive design
- **JavaScript (vanilla)** — mobile menu toggle and contact form validation
- **Google Fonts** — free web fonts (Sora and Inter), no paid services

No frameworks or build tools are required. The site runs directly in the browser.

## File Structure

```
fitness-wellness-website/
  index.html
  fitness.html
  wellness.html
  nutrition.html
  contact.html
  css/
    style.css
  js/
    script.js
  images/
    README.txt
  README.md
```

All filenames are lowercase and all paths are relative, so the site works from any folder or hosting location.

## GitHub Pages Deployment Steps

1. Sign in to [github.com](https://github.com) and create a new **public** repository, for example `fitness-wellness-website`.
2. Upload all the project files and folders, keeping the folder structure exactly as shown above (`index.html` must be in the repository root).
3. Commit the files to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, set the source to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then click **Save**.
6. Wait one or two minutes, then visit the published site at:
   `https://<your-username>.github.io/fitness-wellness-website/`
7. Test every page and link on the live site using the checklist below.

## Testing Checklist

- [ ] Navigation links work on all pages.
- [ ] Contact form fields display correctly.
- [ ] Required form fields validate correctly.
- [ ] Website displays correctly on desktop.
- [ ] Website displays correctly on tablet.
- [ ] Website displays correctly on mobile.
- [ ] Website works in Chrome, Edge, and Firefox.
- [ ] Images or visual elements display correctly.
- [ ] Text is readable.
- [ ] Footer appears on every page.
- [ ] GitHub Pages site loads correctly.

## Disclaimer

FitWell Guide provides general information only. It does not offer medical claims or personalised medical or diet advice. Anyone with questions about their own health, exercise, or diet should speak to a qualified professional.
