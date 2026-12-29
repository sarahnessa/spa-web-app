# Serenova Wellness Spa

A responsive single-page wellness and spa web application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, featuring comprehensive testing via **Playwright** and **Vitest**.

## Live Demo

- **Storefront:** [https://sarahnessa.github.io/spa-web-app/](https://sarahnessa.github.io/spa-web-app/)
- **Admin View (unlinked):** [https://sarahnessa.github.io/spa-web-app/admin/](https://sarahnessa.github.io/spa-web-app/admin/)

## Preview

<img width="360" height="203" alt="spa_5" src="https://github.com/user-attachments/assets/05cf4a34-5fa2-4517-b9a4-973d2145cf80" />

## Highlights

- **Responsive Booking Flow:** Seamless navigation across _Home_, _About Us_, _Book Now_, _Gallery_, and _Contact_ with a mobile-friendly drawer.
- **Standalone Admin View:** Includes an unlinked `/admin/` route for internal or demo management workflows outside the primary guest navigation.
- **Automated Booking Confirmations:** Sends an HTML appointment summary via EmailJS (`bookingConfirmationEmail.ts`) with a local demo fallback and accessible error states.
- **Accessible & Tested:** Uses semantic markup, ARIA attributes, and automated checks with `vitest-axe` and Playwright across Chromium, Firefox, WebKit, and mobile viewports.
- **Modern Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Oxlint, and Prettier.

## Project Structure

```text
├── e2e/                 # Playwright multi-browser E2E tests
├── src/                 # React components, pages, and styles
├── tests/               # Vitest unit & accessibility tests
├── playwright.config.ts # E2E & mobile viewport configuration
└── vite.config.ts       # Vite & Vitest configuration
```

## Quick Start & Testing

```bash
npm install               # Install dependencies
npm run dev               # Start dev server at http://localhost:5173/spa-web-app/
npm run test              # Run Vitest unit & a11y tests
npx npm run test:e2e      # Run Playwright E2E tests
npm run build             # Production build
```

---

## Links

- **Live App:** [https://sarahnessa.github.io/spa-web-app/](https://sarahnessa.github.io/spa-web-app/)
- **Admin Route:** [https://sarahnessa.github.io/spa-web-app/admin/](https://sarahnessa.github.io/spa-web-app/admin/)
- **Repository:** [https://github.com/sarahnessa/spa-web-app](https://github.com/sarahnessa/spa-web-app)

## Author

**Sarah Nessa** — Front-End Developer

- GitHub: [@sarahnessa](https://github.com)
- Email: sarahnessaa@gmail.com
