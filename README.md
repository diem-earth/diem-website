# Diem Landing Page

A minimal, terminal-inspired static landing page for Diem.

## Features

- **Terminal-style hero** with typewriter effect
- **Responsive design** (mobile-first)
- **Accessibility features** including reduced-motion support
- **Pure static** - no build tools required
- **SEO optimized** with meta tags and semantic HTML

## Local Preview

### Option 1: Python (Recommended)
```bash
# Navigate to the website directory
cd website

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open http://localhost:8000 in your browser.

### Option 2: Node.js
```bash
# Install a simple server globally
npm install -g serve

# Navigate to website directory and serve
cd website
serve -s . -l 8000
```

### Option 3: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## File Structure

```
website/
├── index.html          # Main HTML structure
├── styles.css          # All styles with CSS tokens
├── script.js           # Typewriter effect & smooth scrolling
├── assets/
│   ├── logo.svg        # Diem logo
│   ├── favicon.svg     # Green "D" favicon
│   └── og-image.png    # OpenGraph placeholder
└── README.md           # This file
```

## Color Palette

- **Background**: #0a0a0a (dark black)
- **Text**: #e5e5e5 (light gray)
- **Accent**: #20ff6b (terminal green)
- **Dim**: #9aa39f (muted gray)

## Typography

Uses monospace font stack: SF Mono, JetBrains Mono, Fira Code with system fallbacks.

## Performance

- **No build step** - ready to deploy as static files
- **Lightweight** - under 200 lines per file
- **Fast loading** - minimal dependencies
- **Accessible** - respects reduced motion preferences

## Deployment

Simply upload all files to any static hosting service:
- Netlify (drag & drop)
- Vercel
- GitHub Pages
- AWS S3
- Any web server

The site is completely self-contained with no external dependencies.