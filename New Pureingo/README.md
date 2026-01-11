# Pureingo - Fresh Grocery & Daily Needs Website

A modern, production-ready e-commerce website for an Indian grocery and daily-needs brand built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first approach, fully responsive across all devices
- **Product Catalog**: Browse products with category filtering and search
- **Shopping Cart**: Add items, manage quantities, calculate totals (client-side)
- **Product Details**: Detailed product pages with image galleries
- **Contact Form**: Validated contact form with client-side validation
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Optimized images, skeleton loaders, fast load times
- **No External Dependencies**: No paid services, no authentication required

## Pages

- **Home**: Hero section, categories, featured products, testimonials
- **Products**: Full product grid with filtering and search
- **Product Detail**: Individual product pages with quantity selector
- **About Us**: Brand story, mission, vision, and values
- **Contact**: Contact form with validation and map integration
- **Cart**: Shopping cart with item management

## Getting Started

### Prerequisites

- Node.js 18+ installed

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

This project is ready to deploy on Render.com:

1. Push the code to GitHub
2. Connect your repository to Render
3. Configure build settings:
   - Build Command: `npm run build`
   - Start Command: `npm start`
4. Deploy!

## Project Structure

```
pureingo/
├── app/                    # Next.js App Router pages
│   ├── about/             # About Us page
│   ├── cart/              # Cart page
│   ├── contact/           # Contact page
│   ├── products/          # Products listing and detail pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── Header.tsx         # Site header with navigation
│   ├── Footer.tsx         # Site footer
│   ├── ProductCard.tsx    # Product card component
│   ├── CategoryCard.tsx   # Category card component
│   ├── CartItem.tsx       # Cart item component
│   ├── SearchBar.tsx      # Search input component
│   └── SkeletonLoader.tsx # Loading skeleton component
├── context/              # React Context providers
│   └── CartContext.tsx    # Shopping cart state management
├── lib/                  # Utility functions and data
│   ├── types.ts          # TypeScript type definitions
│   ├── data.ts           # Mock product data
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Key Technologies

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icon library
- **React Context**: State management

## License

© 2024 Pureingo. All rights reserved.
