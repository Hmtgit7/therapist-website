# Dr. Maya Reynolds Therapy Website

A professional, responsive therapy website built with modern web technologies for a licensed psychologist in Santa Monica, CA.

## Overview

This single-page application showcases Dr. Maya Reynolds' therapy practice, featuring her specializations in anxiety therapy, trauma counseling (EMDR), and burnout support. The website is designed to provide potential clients with comprehensive information about services, therapeutic approaches, and an easy way to schedule consultations.

## Live Demo

https://therapist-website-olive.vercel.app/

## Features

- **Modern Design** - Clean, calming aesthetic with teal and warm gold color palette
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Subtle scroll effects and transitions
- **Interactive Components** - FAQ accordions, testimonial carousel, and navigation
- **SEO Optimized** - Meta tags, structured data, and semantic HTML
- **Accessibility Compliant** - WCAG 2.1 AA standards with keyboard navigation and ARIA labels

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Fonts:** Inter, Playfair Display
- **Deployment:** Vercel

## Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Hmtgit7/therapist-website.git

# Navigate to the project directory
cd therapist-website

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

## Project Structure

```
therapist-website/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main homepage
│   ├── globals.css         # Global styles and CSS variables
│   ├── icon.tsx            # Favicon configuration
│   └── apple-icon.tsx      # Apple touch icon
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Navigation header
│   │   └── Footer.tsx      # Site footer
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section with CTA
│   │   ├── TrustBar.tsx    # Credentials and trust badges
│   │   ├── About.tsx       # About Dr. Maya
│   │   ├── Services.tsx    # Therapy services offered
│   │   ├── HowItWorks.tsx  # 4-step process guide
│   │   ├── Approach.tsx    # Therapeutic methods
│   │   ├── Office.tsx      # Office photos gallery
│   │   ├── Testimonials.tsx # Client testimonials
│   │   ├── FAQ.tsx         # Frequently asked questions
│   │   └── Contact.tsx     # Contact form and details
│   ├── shared/
│   │   └── BackToTop.tsx   # Back to top button
│   └── ui/                 # Reusable UI components
├── hooks/                  # Custom React hooks
├── lib/
│   ├── constants.ts        # Site-wide configuration
│   └── utils.ts            # Utility functions
└── public/
    └── images/             # Image assets
```

## Website Sections

1. **Hero** - Compelling headline with key statistics and call-to-action
2. **Trust Bar** - Professional credentials and certifications
3. **About** - Dr. Maya's background, education, and philosophy
4. **Services** - Three core therapy specializations
5. **How It Works** - Simple 4-step process for new clients
6. **Approach** - Therapeutic methods (CBT, EMDR, mindfulness)
7. **Office** - Photo gallery of the Santa Monica office
8. **Testimonials** - Client success stories and reviews
9. **FAQ** - Answers to common questions with interactive accordion
10. **Contact** - Contact form with office location and hours

## Configuration

### Update Site Information

Edit `lib/constants.ts` to customize:

- Therapist name and credentials
- Contact details (phone, email)
- Office address and hours
- Services and specializations
- Testimonials and reviews
- Navigation menu items

### Customize Color Theme

Modify colors in `app/globals.css`:

```css
:root {
  --primary: #4a7c7e; /* Teal - primary brand color */
  --accent: #d4a574; /* Warm Gold - accent color */
  --background: #fafaf8; /* Cream - page background */
  --secondary: #f4ede4; /* Beige - secondary sections */
}
```

### Add Images

Place the following images in `public/images/`:

- Hero section portrait
- About section photo
- Main therapy room
- Office entrance/waiting area
- Comfortable seating area
- Private therapy space

## Scripts

```bash
npm run dev          # Start development server on localhost:3000
npm run build        # Create optimized production build
npm run start        # Start production server
npm run lint         # Run ESLint for code quality
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com) and sign in
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Manual Build

```bash
# Create production build
npm run build

# Test the production build locally
npm run start
```

## SEO Features

- Optimized meta tags for search engines
- Structured data (JSON-LD) for rich snippets
- Semantic HTML5 elements
- Next.js Image optimization
- Dynamic sitemap generation
- Proper robots.txt configuration
- Custom favicon and Apple touch icons

## Accessibility

- WCAG 2.1 AA compliant
- Full keyboard navigation support
- Proper ARIA labels and roles
- Focus indicators on interactive elements
- Screen reader compatibility
- Skip to content link
- Sufficient color contrast ratios

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is a client project. For updates, modifications, or bug fixes, please contact the development team.

## License

© 2026 Dr. Maya Reynolds Therapy. All rights reserved.

## Developer

**Built by:** Hmt  
**GitHub:** [@Hmtgit7](https://github.com/Hmtgit7)  
**Email:** hmtloharcoding3579@gmail.com

---

Built with ❤️ using Next.js and Tailwind CSS
