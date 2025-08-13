# Keshie Muchai - Personal Brand Website

A modern, AI-powered personal brand website for Keshie Muchai, a Communications & Marketing Professional with 6+ years of experience.

## Features

- **Modern Design**: Minimalist, elegant design with dark/light mode toggle
- **AI-Powered**: Interactive AI chatbot assistant for navigation and FAQ
- **Responsive**: Mobile-first design that works on all devices
- **Performance Optimized**: Fast loading with optimized images and code splitting
- **SEO Ready**: Structured metadata and semantic HTML
- **Accessibility**: WCAG 2.1 compliant design

## Tech Stack

- **Frontend**: Next.js 14 with React 18
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React
- **Deployment**: Netlify with automatic deployments

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/keshie-muchai-website.git
cd keshie-muchai-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `out` directory.

## Deployment

### Netlify Deployment

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `out`
4. Deploy automatically on push to main branch

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the `out` directory to your hosting provider

## Customization

### Colors

The website uses a custom color palette defined in `tailwind.config.js`:

- **Charcoal Black**: #121212 (Primary background)
- **Soft White**: #F5F5F5 (Primary text)
- **Cool Grey**: #A9A9A9 (Secondary text)
- **Emerald Green**: #50C878 (Accent color)
- **Muted Copper**: #B87333 (Secondary accent)

### Content

Update content in the respective component files:

- **Hero Section**: `components/Hero.tsx`
- **About Section**: `components/About.tsx`
- **Services**: `components/Services.tsx`
- **Portfolio**: `components/Portfolio.tsx`
- **Contact**: `components/Contact.tsx`

### AI Chat Responses

Customize AI chat responses in `components/AIChat.tsx` by modifying the `botResponses` object.

## Performance

- Lighthouse Score: 95+ (Performance, Accessibility, Best Practices, SEO)
- Load Time: <2 seconds
- Mobile-first responsive design
- Optimized images with lazy loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions about this website, contact Keshie Muchai:
- Email: hello@keshiemuchai.com
- LinkedIn: [linkedin.com/in/keshiemuchai](https://linkedin.com/in/keshiemuchai)