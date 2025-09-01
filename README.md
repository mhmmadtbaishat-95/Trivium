# Trivium Website

A modern, responsive website for Trivium - Building a Better Future.

## Project Structure

```
Trivium_Newfile/
├── index.html                 # Main entry point
├── README.md                  # Project documentation
├── src/                       # Source files
│   ├── pages/                 # HTML pages
│   │   ├── index.html         # Main homepage
│   │   ├── service.html       # Generic service page template
│   │   └── services.html      # Services overview page
│   ├── styles/                # CSS stylesheets
│   │   ├── styles.css         # Main stylesheet
│   │   ├── service-page.css   # Service page specific styles
│   │   └── services.css       # Services page specific styles
│   ├── scripts/               # JavaScript files
│   │   ├── app.js             # Main application logic
│   │   ├── content-data.js    # Main content data
│   │   ├── service-data.js    # Service-specific data
│   │   ├── service-page.js    # Service page functionality
│   │   ├── services.js        # Services page functionality
│   │   └── hero-animations.js # Hero section animations
│   └── assets/                # Static assets
│       ├── images/            # Image files
│       └── icons/             # Icon files
└── public/                    # Public assets (if needed)
```

## Features

- **Responsive Design**: Mobile-first approach with modern CSS
- **Dynamic Content**: JSON-driven content management
- **Modern Animations**: GSAP-powered animations
- **Service Pages**: Generic template for individual services
- **SEO Optimized**: Proper meta tags and structure
- **Performance**: Optimized loading and animations

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Modern JavaScript features
- **GSAP**: Professional animations
- **Netlify Forms**: Contact form handling

## Getting Started

1. Open `index.html` in your browser
2. Navigate through the site using the navigation menu
3. Click on service cards to view detailed service pages

## Service Pages

The service pages use a generic template (`service.html`) that dynamically loads content based on URL parameters:

- `src/pages/service.html?type=construction` - Construction services
- `src/pages/service.html?type=trading` - Trading services  
- `src/pages/service.html?type=manufacturing` - Manufacturing services

## Content Management

All content is managed through JSON files:

- `src/scripts/content-data.js` - Main site content
- `src/scripts/service-data.js` - Service-specific content

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Trivium. All rights reserved.
# Trivium
# Trivium
