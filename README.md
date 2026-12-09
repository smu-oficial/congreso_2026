# Congreso SMU 2026

Official landing page for the 2026 Congress of the Sociedad Mexicana de Urología (Mexican Urological Society).

- Published website: https://congresosmu2026.mx/
- Dates: November 11–15, 2026
- Venue: Centro Internacional de Congresos de Yucatán (CIC), Mérida, Yucatán

## Overview

This repository contains a static web application that presents information about Congreso SMU 2026, including the welcome message, speakers, board of directors, participating societies, free-paper submissions, registration fees, lodging, venue, weather, and the interactive exhibition floor plan.

The project does not use Next.js or require a database. It is built with HTML, CSS, and JavaScript and can be published directly through GitHub Pages or another static hosting service.

## Features

- Responsive layout for desktop, tablet, and mobile
- Section-based content with internal navigation
- Countdown to the event
- Speaker and hotel carousels powered by Owl Carousel
- Mérida weather forecast powered by OpenWeather
- Invitation letter generation in PDF format with jsPDF
- Downloadable calls, programs, and official documents
- Interactive exhibition map powered by Mapplic
- Google Analytics integration
- Responsive WebP images
- Registration, lodging, and calendar links to external CheckinMe and AddEvent services

## Technologies

- HTML5
- CSS3
- JavaScript ES5/ES6
- jQuery
- Owl Carousel
- jsPDF
- OpenWeather API
- Google Analytics
- Mapplic
- Cirrus CSS
- gh-pages

## Requirements

The following tools are recommended for editing the site:

- Node.js 18 or a compatible version
- npm
- A modern web browser

No environment variables or application server are required to run the static version.

## Quick Start

Clone the repository and enter the project directory:

```bash
git clone https://github.com/smu-oficial/congreso_2026.git
cd congreso_2026
npm install
```

### Run locally

Because the project loads relative resources, run it through a local HTTP server. One option using Python is:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

You can also use:

```bash
npx serve .
```

There is no `npm run dev` script because this project does not include a Next.js or other application development server.

## Available Scripts

The current `package.json` only defines deployment through `gh-pages`:

```bash
npm run deploy
```

This command publishes the `dist/` directory. Since the current application is stored directly in the repository root, create that directory first or update the script to point to the content that should be published.

For example, after manually creating a `dist/` directory containing `index.html` and all required resources:

```bash
npm run deploy
```

Alternatively, GitHub Pages can publish the `main` branch directly from the repository root or publish the `gh-pages` branch according to the repository settings.

## Project Structure

```text
congreso_2026/
├── index.html          # Main page and visible content
├── css/
│   ├── index.css       # Project-specific styles
│   ├── cirrus-all.min.css
│   └── owl.theme.default.min.css
├── js/
│   ├── main.js         # Navigation, countdown, carousels, and weather
│   ├── json-app.js     # Dynamic content rendering
│   ├── pdf-app.js      # Invitation PDF generation
│   ├── plugins.js      # Additional component initialization
│   └── jspdf.min.js    # Local jsPDF library
├── assets/
│   ├── main/           # Branding, backgrounds, and video poster
│   ├── hero/           # Responsive header images
│   ├── directiva/      # Board of directors photographs
│   ├── profesores/     # International speaker photographs
│   ├── sociedades/     # Guest and allied society logos
│   ├── hospedaje/      # Hotel images
│   ├── sede/           # Destination photographs
│   ├── destino/        # CIC Yucatán images
│   ├── doc/            # PDFs and informational resources
│   ├── media/          # Main video
│   └── icons/          # Favicons and device icons
└── package.json
```

## Dynamic Data

`js/json-app.js` loads `js/data.json` using `XMLHttpRequest`. This file is used to build sections such as the board of directors, societies, speakers, committees, fees, and contact information.

If `js/data.json` is missing from a deployment, dynamic sections may appear empty because the browser cannot retrieve the local data. Keep the file in the published output and preserve the schema expected by `json-app.js`.

## External Configuration

Before publishing to production, review the integrations in [index.html](index.html) and [js/main.js](js/main.js):

- Google Analytics: ID `G-VT01YZXV1M`
- Google Search Console verification meta tag
- OpenWeather API key and Mérida city configuration
- Mapplic library loaded from a CDN
- jQuery, Cirrus, Remix Icon, and Zoomist resources loaded from CDNs
- CheckinMe registration and lodging links
- AddEvent calendar links

The OpenWeather key is currently exposed in browser-side code. For production, rotate it if necessary or replace it with an integration that controls access through a backend or secured service.

## Development and Editing

Main editing locations:

- `index.html`: structure, sections, links, and metadata
- `css/index.css`: styles and responsive layout
- `js/main.js`: countdown, navigation, carousels, and weather
- `js/json-app.js`: dynamic data rendering
- `js/pdf-app.js`: invitation PDF generation
- `assets/`: images, documents, and video

When replacing images or documents, keep the paths used by `index.html` or update every corresponding reference.

## Local Validation

Before publishing, verify at least the following:

1. All images and PDFs load through their relative paths.
2. `js/data.json` is available if dynamic sections are used.
3. The menu and carousels work on mobile and desktop.
4. The PDF is generated with the expected filename.
5. Registration and lodging links are valid.
6. The page loads without browser console errors.

## Deployment

The site is designed for GitHub Pages. It can publish static files directly or through a deployment branch.

General configuration:

1. Ensure `index.html` is available at the published root.
2. Include the `assets/`, `css/`, and `js/` directories.
3. Configure the custom domain if applicable.
4. Keep paths relative, since a root-absolute path beginning with `/` may break the site under a GitHub Pages subpath.
