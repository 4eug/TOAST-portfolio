# Portfolio Website

A modern portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v4** - Utility-first CSS framework

## Responsive Breakpoints

- **Mobile**: Base styles (0px - 767px)
- **Tablet**: `md:` prefix (768px and up)
- **Desktop**: `lg:` prefix (1024px and up)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Figma MCP Setup

To connect to Figma designs via MCP:

1. **Install Figma MCP Server** (if not already installed):
   - The MCP server should be running on `http://127.0.0.1:3845/mcp`
   - Check your `.cursor/mcp.json` configuration

2. **Verify Connection**:
   - The Figma MCP server should be running
   - You can test the connection by providing a Figma URL

3. **Using Figma Designs**:
   - Share your Figma design URL or node ID
   - The implementation will fetch design specs, screenshots, and assets
   - Components will be built to match the design with 1:1 fidelity

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles & Tailwind config
├── components/         # Reusable components
├── public/            # Static assets
└── types/             # TypeScript type definitions
```

## Development Notes

- All components are built with mobile-first approach
- Use Tailwind's responsive prefixes: `md:` for tablet, `lg:` for desktop
- TypeScript strict mode is enabled for type safety
# TOAST-portfolio
