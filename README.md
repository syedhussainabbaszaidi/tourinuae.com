# TourInUAE

Official website repository for [TourInUAE](https://tourinuae.com/), a travel and tours website focused on experiences and attractions across the United Arab Emirates.

## Website

- Live website: https://tourinuae.com/
- Default branch: `main`

## Project Overview

The website is built as a static, multi-page website using HTML, CSS, and JavaScript. It presents tour and activity information and provides visitors with ways to explore and enquire about experiences in the UAE.

Current page categories include:

- Dubai desert safari experiences (evening, morning, VIP, private, overnight, and other safari options)
- Dubai and Abu Dhabi city tours
- Dhow cruises
- Adventure activities and attraction tickets

## Technology

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3
- Bootstrap Icons
- Google Fonts (Outfit and DM Serif Display)

## Repository Structure

```text
.
├── assets/
│   ├── css/       # Stylesheets
│   ├── img/       # Website images, icons, and graphics
│   └── js/        # JavaScript files
├── index.html     # Homepage
├── about.html     # About page
├── contact.html   # Contact page
├── robots.txt     # Search engine crawling rules
└── sitemap.xml    # XML sitemap
```

The repository also contains individual HTML pages for tours, activities, and attractions.

## Local Preview

Because this is a static website, no package installation or build step is required.

1. Clone or download the repository.
2. Open `index.html` in a browser, or serve the project directory with any local static web server.
3. Keep the `assets/` directory alongside the HTML files so styles, scripts, and images load correctly.

## Deployment

The production website is hosted at [tourinuae.com](https://tourinuae.com/). The `main` branch is the primary branch for website changes. Any automated deployment workflow should be configured with the hosting provider's deployment credentials stored securely as GitHub Actions secrets.

## SEO

The site includes page-level metadata, canonical URLs, social sharing metadata, structured data, a `robots.txt` file, and an XML sitemap.

---

© TourInUAE. All rights reserved.
