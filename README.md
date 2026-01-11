# Portfolio Website

A professional, elegant portfolio website for Product Managers specializing in traffic management systems, smart infrastructure, and machine learning research.

## 🌟 Project Overview

This is a static portfolio website built with pure HTML, CSS, and JavaScript. It features a clean, minimalist design with a light color scheme, perfect for GitHub Pages deployment.

### Key Features

- ✨ Professional, minimalist design with light color palette
- 📱 Fully responsive (mobile-first approach)
- ♿ Accessibility compliant (WCAG 2.1 Level AA)
- 🚀 SEO optimized with structured data
- ⚡ Fast loading with optimized assets
- 🎨 Smooth animations and micro-interactions
- 📄 Multiple pages for products and research papers

## 📁 Project Structure

```
portfolio-website/
├── index.html                 # Main homepage with all sections
├── 404.html                   # Custom 404 error page
├── products/                  # Product detail pages
│   ├── right-of-way.html
│   ├── traffic-management.html
│   └── smart-bin.html
├── research/                  # Research paper pages
│   ├── ml-traffic-prediction.html
│   ├── smart-infrastructure.html
│   ├── optimization-algorithms.html
│   ├── computer-vision-traffic.html
│   └── predictive-maintenance.html
├── assets/
│   ├── css/
│   │   └── style.css         # Complete stylesheet
│   ├── js/
│   │   └── main.js           # Interactive functionality
│   └── images/               # Image assets
│       ├── products/
│       ├── research/
│       └── profile/
├── README.md                  # This file
├── CONTENT_CHECKLIST.md       # Guide for replacing placeholder content
├── .gitignore
├── robots.txt
└── sitemap.xml
```

##🛠️ Technology Stack

- **HTML5**: Semantic markup with ARIA labels
- **CSS3**: Custom properties, Grid, Flexbox
- **JavaScript (ES6+)**: Vanilla JS with modern features
- **Google Fonts**: Inter & Open Sans
- **No frameworks or dependencies**: Lightweight and fast

## 🚀 Quick Start

### Local Development

1. Clone this repository or download the files
2. Open `index.html` in your web browser
3. No build process required!

### Live Preview

Simply open the `index.html` file in any modern web browser. The website works without a server, though some features like forms may require additional setup.

## 📝 Customization Guide

### Step 1: Replace Placeholder Content

Use the **[CONTENT_CHECKLIST.md](CONTENT_CHECKLIST.md)** file to systematically replace all placeholder content:

- Personal information (name, email, social links)
- Product details and images
- Research paper information
- About section content
- Experience and education
- Profile photos

### Step 2: Update Images

Replace placeholder images in the `assets/images/` directory:

```
assets/images/
├── products/          # Product screenshots and images
├── research/          # Research-related graphics
└── profile/           # Your profile photo
```

**Image Guidelines:**
- Hero images: 1920x1080px, <200KB
- Product cards: 800x600px, <100KB
- Profile photo: 400x500px, <50KB
- Use WebP format with JPG fallback for best performance

### Step 3: Update Meta Tags

Edit the following in each HTML file:

```html
<title>[Your Name] - Product Manager | Traffic Management & Smart Infrastructure</title>
<meta name="description" content="Your custom description">
<meta property="og:title" content="Your custom title">
<!-- Update all [placeholders] with your actual information -->
```

### Step 4: Update Colors (Optional)

Modify CSS variables in `assets/css/style.css`:

```css
:root {
  --color-accent-primary: #4A90E2;  /* Change to your brand color */
  --color-accent-secondary: #2C5F8D;
  /* ... other variables */
}
```

## 🌐 Deployment to GitHub Pages

### Option 1: Deploy to username.github.io

1. Create a repository named `username.github.io` (replace `username` with your GitHub username)
2. Push all files to the `main` branch
3. Your site will be live at `https://username.github.io`

### Option 2: Deploy to a Project Repository

1. Create any repository (e.g., `portfolio`)
2. Push all files to the `main` branch
3. Go to Settings > Pages
4. Select source: "Deploy from a branch"
5. Select branch: `main` and folder: `/ (root)`
6. Your site will be live at `https://username.github.io/portfolio`

### Deployment Steps

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial portfolio website"

# Add remote repository
git remote add origin https://github.com/username/username.github.io.git

# Push to GitHub
git push -u origin main
```

Changes typically go live within 1-2 minutes after pushing.

## 📋 Features by Section

### Navigation Header
- Fixed/sticky navigation with smooth scroll
- Active section highlighting
- Mobile hamburger menu
- Shadow on scroll

### Hero Section
- Full viewport height landing
- Clear call-to-action buttons
- Scroll indicator animation

### Products Section
- 3-column grid layout (responsive)
- Hover effects with card elevation
- Links to detailed product pages

### Research Section
- Grid layout for research papers
- Tags for keywords
- Links to full paper pages

### About Section
- Two-column layout with profile image
- Skills with visual progress bars
- Education and certifications

### Experience Section
- Timeline layout with markers
- Current projects showcase
- Progress indicators

### Contact Section
- Contact form with validation
- Contact information display
- Social media links

### Footer
- Quick navigation links
- Social media icons
- Copyright notice

## ⚡ Performance Optimization

- **Lazy loading**: Images load as you scroll
- **CSS/JS minification**: Consider minifying for production
- **Responsive images**: Using srcset for different screen sizes
- **Fast loading**: Target <3 seconds on 3G

### Performance Checklist

- [ ] Run Lighthouse audit (target >85 score)
- [ ] Optimize all images (use tools like TinyPNG)
- [ ] Test on slow connections
- [ ] Verify lazy loading works
- [ ] Check mobile performance

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels for screen readers
- Keyboard navigation support
- Color contrast ratio 4.5:1+
- Focus indicators on all interactive elements
-Alt text for all images
- Skip-to-content link

### Accessibility Testing

```bash
# Recommended tools:
- WAVE accessibility checker
- Lighthouse accessibility audit
- Screen reader testing (NVDA/VoiceOver)
- Keyboard-only navigation test
```

## 🔍 SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing (Open Graph, Twitter Cards)
- Structured data (JSON-LD)
- XML sitemap
- robots.txt
- Descriptive page titles and meta descriptions

### SEO Checklist

- [ ] Update meta tags on all pages
- [ ] Generate and submit XML sitemap
- [ ] Set up Google Search Console
- [ ] Verify structured data with Google Rich Results Test
- [ ] Check mobile-friendliness

## 📱 Browser Support

- ✅ Chrome/Edge (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ iOS Safari
- ✅ Chrome Mobile

## �� Form Handling

The contact form needs a backend service to work. Options:

### Option 1: Formspree (Recommended)

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Replace form action in `index.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="contact-form">
```

### Option 2: Netlify Forms

If deploying to Netlify, add `data-netlify="true"` to the form:

```html
<form data-netlify="true" class="contact-form">
```

### Option 3: Email Link

Replace the form with a simple email link:

```html
<a href="mailto:your.email@example.com?subject=Portfolio Inquiry" class="btn btn-primary">
  Email Me
</a>
```

## 🐛 Troubleshooting

### Images not displaying
- Check file paths are correct (case-sensitive on Linux/Mac)
- Verify images exist in the `assets/images/` directory
- Check image file extensions match HTML references

### CSS not loading
- Verify the path to `style.css` is correct
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for errors

### JavaScript not working
- Open browser console (F12) and check for errors
- Verify `main.js` is loaded correctly
- Ensure DOM content is loaded before scripts run

### Mobile menu not working
- Check JavaScript is loaded
- Verify no console errors
- Test hamburger button click event

## 📚 Additional Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)

## 📄 License

This project is open source and available for personal and commercial use. Feel free to customize and use it for your portfolio!

## 🤝 Support

If you have questions or need help:

1. Check the [CONTENT_CHECKLIST.md](CONTENT_CHECKLIST.md) for content replacement guidance
2. Review this README for setup and deployment instructions
3. Check browser console for error messages

## 🎯 Next Steps After Deployment

1. ✅ Replace all placeholder content
2. ✅ Add your actual images
3. ✅ Test all links and functionality
4. ✅ Run Lighthouse audit
5. ✅ Submit sitemap to Google Search Console
6. ✅ Share your portfolio!

---

**Built with ❤️ using HTML, CSS, and JavaScript**

*Last updated: 2024*

## Model Configuration

- **Claude Haiku 4.5:** Enabled for all clients via `model_config.json`.
  - Purpose: Provides a repository-level flag for deployment tooling and local scripts to read and apply model-related settings.
  - Note: This file documents and toggles the flag locally — enabling a model in hosted services requires updating the provider's admin or API settings.

