# RoStudio Desktop

Desktop application for [RoStudio](https://rostud.io/) — The AI Code Editor for Roblox.

Built with Electron + React + Tailwind CSS.

## Features

- Full landing page with all sections (Hero, Features, FAQ, Testimonial, CTA)
- Login / Signup with Google OAuth
- Pricing modal (Free & Plus plans)
- Terms of Service & Privacy Policy pages
- Cross-platform: Windows, macOS, Linux

## Development

### Prerequisites

- Node.js 18+
- npm 9+

### Setup

```bash
npm install
```

### Run in development mode

```bash
npm run electron:dev
```

This starts both the Vite dev server and Electron simultaneously.

### Run only the web UI (without Electron)

```bash
npm run dev
```

### Build

Build for all platforms:

```bash
npm run electron:build:all
```

Or build for a specific platform:

```bash
npm run electron:build:win    # Windows
npm run electron:build:mac    # macOS
npm run electron:build:linux  # Linux
```

Output binaries are placed in the `release/` directory.

## Configuration

### Google OAuth

Set the `GOOGLE_CLIENT_ID` environment variable before launching:

```bash
export GOOGLE_CLIENT_ID=your-client-id-here
```

Or create a `.env` file in the project root:

```
GOOGLE_CLIENT_ID=your-google-client-id
```

## Tech Stack

- **Electron** — Desktop shell
- **React 18** — UI framework
- **Vite** — Build tool
- **Tailwind CSS** — Styling
- **React Router** — Navigation
- **Lucide React** — Icons
- **electron-builder** — Packaging & distribution

## License

Proprietary — Onbaby LLC
