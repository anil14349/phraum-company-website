# Phraum IT Consulting LLP - Company Website

Professional landing page and product showcase for Phraum IT Consulting LLP's healthcare software solutions.

## Features

- **Modern Landing Page** with hero section, features showcase, and solutions
- **Responsive Design** that works on desktop, tablet, and mobile
- **Demo Clinic Access** with pre-configured credentials
- **Professional UI** built with Tailwind CSS
- **Performance Optimized** with Next.js 14
- **SEO Ready** with proper metadata and structure

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Hosting**: Vercel (ready to deploy)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Project Structure

```
phraum-company-site/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── HeroSection.tsx     # Hero section
│   ├── FeaturesSection.tsx # Features grid
│   ├── SolutionsSection.tsx # Solutions showcase
│   ├── DemoSection.tsx     # Demo clinic info
│   ├── CTASection.tsx      # Call-to-action
│   └── Footer.tsx          # Footer
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Sections

### 1. Header & Navigation
- Sticky navigation with logo
- Mobile-responsive menu
- Login and Get Started CTAs

### 2. Hero Section
- Compelling headline
- Subheading with key value propositions
- Primary and secondary CTAs
- Featured image placeholder

### 3. Features Section
- 6 key features displayed in grid
- Icons from Lucide React
- Hover effects and descriptions

### 4. Solutions Section
- Three clinic type solutions:
  - Dental Clinics
  - Diagnostic Centers
  - General Clinics
- Customizable content for each

### 5. Demo Section
- Demo clinic information
- Credentials provided
- Benefits checklist
- Access button

### 6. CTA Section
- Main call-to-action
- Partnership inquiry option
- Gradient background

### 7. Footer
- Multiple columns
- Quick links
- Social media
- Copyright info

## Demo Clinic Access

**URL**: [Clinic Portal](http://localhost:3001)

**Credentials**:
- **Email**: admin@sunrise-demo.clinic
- **Password**: DemoPass@123

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```js
theme: {
  extend: {
    colors: {
      primary: '#1e40af',
      secondary: '#10b981',
    },
  },
}
```

### Content
All text, descriptions, and links can be edited in the component files:
- `components/HeroSection.tsx` - Main headline and CTA
- `components/FeaturesSection.tsx` - Features list
- `components/SolutionsSection.tsx` - Solutions content
- `components/DemoSection.tsx` - Demo info and credentials

### Images
Replace placeholder divs with actual images:

```tsx
// Instead of placeholder div:
<div className="aspect-video bg-gradient-to-br...">

// Use Next.js Image component:
import Image from 'next/image';
<Image src="/images/dashboard.png" alt="Dashboard" width={800} height={600} />
```

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repository to Vercel
3. Vercel will auto-detect Next.js
4. Deploy with one click

```bash
vercel
```

## SEO

The site includes:
- Proper meta tags in `layout.tsx`
- Semantic HTML structure
- Mobile-responsive design
- Optimized images
- Internal linking

## Performance

- Optimized with Next.js App Router
- Server-side rendering where needed
- Client components for interactivity
- Lazy loaded components
- Tailwind CSS purging unused styles

## Support

For issues or questions, contact Phraum IT Consulting LLP.

## License

© 2024 Phraum IT Consulting LLP. All rights reserved.

<!-- Deployed automatically via Vercel GitHub integration -->
