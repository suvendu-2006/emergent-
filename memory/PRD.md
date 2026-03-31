# Friday AI - Landing Page PRD

## Original Problem Statement
Build a landing page for a chatbot app called "Friday" — an AI assistant. Design inspired by Ferrari website (dark theme, red accents, bold typography). Sections: Hero with CTA, Features/Benefits, Testimonials, FAQ. No pricing.

## Architecture
- **Frontend**: React + Tailwind CSS + Framer Motion + Shadcn UI
- **Backend**: FastAPI (minimal — static landing page)
- **Database**: MongoDB (not used for landing page)

## User Personas
- Potential customers evaluating AI assistant tools
- Enterprise decision-makers
- Developers looking for API integrations

## Core Requirements (Static)
- Ferrari-inspired dark luxury theme (#050505 bg, #FF2800 red accents)
- Cabinet Grotesk + Manrope typography
- Responsive across all devices
- Smooth scroll animations via Framer Motion

## What's Been Implemented (March 31, 2026)
- Navigation: Sticky glass nav with logo, links, CTA, mobile hamburger menu
- Hero: Full-viewport section with background image, massive heading, stats bar
- Features: Bento grid layout (8 cards, including 2 image cards)
- Testimonials: 3 testimonial cards with avatars, star ratings, quotes
- FAQ: 6-item accordion using Shadcn UI
- Footer: CTA band, 4-column link grid, social links, massive FRIDAY watermark

## Testing: 100% pass rate (all 16 tests passed)

## Prioritized Backlog
- P0: None — MVP complete
- P1: Email signup integration (e.g., SendGrid), waitlist functionality
- P2: Blog section, animated chatbot demo/preview, cookie consent banner
- P3: Multi-language support, A/B testing for CTAs

## Next Tasks
1. Add email capture/waitlist form with backend integration
2. Add a live chatbot demo preview section
3. SEO meta tags and Open Graph images
4. Analytics integration (Google Analytics / Plausible)
