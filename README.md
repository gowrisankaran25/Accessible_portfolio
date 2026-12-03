# Accessible Personal Portfolio

A four-page portfolio starter built with semantic HTML5, responsive CSS, and minimal JavaScript.

## Pages
- `index.html` — home
- `about.html` — profile and skills
- `projects.html` — project cards
- `contact.html` — accessible contact form

## Run locally
Open `index.html` in a browser, or serve the folder with a local static server.

## Deploy to GitHub Pages
The GitHub Actions workflow deploys the site whenever changes are pushed to `main`.
For the first deployment, open the repository's **Settings → Pages** and set the
build and deployment source to **GitHub Actions**. The site will then be available
at `https://gowrisankaran25.github.io/Accessible_portfolio/`.

## Customize
1. Update your name, introduction, skills, and project descriptions.
2. Add your real project/demo/repository links where appropriate.
3. Connect `contact.html` to a backend or form service. The current form demonstrates native labels and browser validation; it does not send messages.
4. Add a real profile image only if you have one, with meaningful alternative text when it conveys information.

## Accessibility checklist
- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, and `footer`.
- One descriptive `h1` per page and a logical heading hierarchy.
- Skip link and visible keyboard focus indicators.
- Navigation identifies the current page with `aria-current`.
- Form controls have explicit labels and native required/type validation.
- Status feedback uses a polite live region.
- Reduced-motion preference is respected.
- Responsive layout and readable contrast.

## Lighthouse
The project is designed with Lighthouse Accessibility and SEO best practices in mind, but a guaranteed score of 100 cannot be promised. Scores depend on the final content, browser, hosting setup, and audit environment. Run Lighthouse in Chrome DevTools on each deployed page and fix any reported issues. Add a canonical URL, Open Graph metadata, favicon, sitemap, and robots.txt when you deploy to your own domain.
