# frontend-ai-capstone-project

A modern, mobile-responsive React website for the FlyRank AI frontend engineering internship capstone project. The app delivers a polished user experience with multi-page navigation, interactive animations, validated forms, and contact functionality.

## Status

In development — initial Vite scaffold pending.

## Features

- Multi-page navigation with client-side routing
- Mobile-responsive layout and styling
- Animated UI transitions and interactions
- Form validation with error handling
- Contact form with email delivery
- End-to-end testing of critical user flows

## Tech Stack

- **Vite** — dev server and production build tooling
- **React** — UI components and pages
- **JavaScript (JSX)** — components and logic use `.jsx` files
- **React Router** — client-side routing and navigation
- **Tailwind CSS** — utility-first styling and responsive layout
- **Motion** — component animations ([motion.dev](https://motion.dev))
- **React Hook Form** — form validation and error handling
- **Lucide React** — SVG icons
- **EmailJS** — email delivery from the client
- **Playwright** — end-to-end testing

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
git clone <repo-url>
cd frontend-ai-captone-project
npm install
npm run dev
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Testing

Playwright is planned for end-to-end tests. Once configured, run:

```bash
npm run test:e2e
```

## Environment Variables

When EmailJS is integrated, create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## License

MIT — see [LICENSE](LICENSE).
