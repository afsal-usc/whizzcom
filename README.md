# Whizzcom

Marketing landing page for Whizzcom Media Works — a digital marketing agency for cosmetic clinics.

Built with Next.js 14 (App Router) + TypeScript. Ported from a Claude Design HTML/JSX prototype (`Whizzcom Landing.html`) into responsive React components.

## Stack

- Next.js 14.2 (App Router, static export)
- React 18.3
- TypeScript 5.4
- Plain inline styles + a small responsive CSS layer (`app/globals.css`)
- Nunito (Google Fonts)

## Project layout

```
app/
  layout.tsx       Root layout, font loading, metadata
  page.tsx         Renders <Landing />
  globals.css      Base styles + mobile breakpoints (≤900px, ≤640px)
components/
  whizz-shared.tsx WHIZZ palette, WhizzLogo, Highlight, GridPaper, Doodle SVG set
  landing.tsx      All seven sections: Nav, Hero, Services, Case Study,
                   Testimonial, Pricing, CTA + Footer
public/assets/
  whizzcom-logo.png
```

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Responsive notes

The page is desktop-first. Two breakpoints in `globals.css` adapt it for smaller screens:

- **≤900px** — multi-column grids collapse to one column, card rotations zero out, type scales down.
- **≤640px** — nav links hide (logo + CTA only), hero CTAs become full-width stacked buttons, decorative doodles hide so they don't overlap content, footer stacks.
