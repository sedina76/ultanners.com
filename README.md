# United Leather Tanners — Website

**The Art of Leather, Perfected**

## Contact
- Manager: Ali Abdalla
- Phone: +254 115 950 740
- WhatsApp: +1 619 365 0072
- Email: ultannersltd@gmail.com
- Address: Mowlem off Komarock Rd. 209/9413, PO Box 13271 – 00400, Nairobi, Kenya

---

## Folder Structure

```
ult-website/
├── index.html                  ← Main website file (open this in a browser)
├── README.md                   ← This file
└── assets/
    ├── css/
    │   └── style.css           ← All styles
    ├── js/
    │   └── main.js             ← Mobile menu, form, smooth scroll
    └── images/
        ├── drums.jpg           ← Tanning drums (hero + about + factory)
        ├── wet-blue-hides.jpg  ← Wet blue cow hides (product card)
        ├── goat-wet-blue.jpg   ← Wet blue goat skins (product card)
        ├── brown-crust.jpg     ← Brown crust leather (product card + gallery)
        ├── cream-crust.jpg     ← Cream/natural crust (gallery)
        ├── creams-crust.jpg    ← Natural crust full shot (gallery)
        ├── red-crust.jpg       ← Red drum-dyed crust (gallery)
        ├── wet-salted.jpg      ← Wet salted raw hides (banner + about)
        └── business-card.jpg   ← Business card (reference only)
```

---

## How to Open Locally

1. Keep the entire `ult-website` folder together — do not move files out individually
2. Double-click `index.html` to open in your browser
3. All images and styles load automatically from the `assets/` folder

---

## How to Publish Online (Free Options)

### Option A — Netlify Drop (Easiest, 2 minutes)
1. Go to https://app.netlify.com/drop
2. Drag the entire `ult-website` folder onto the page
3. Your site is live instantly at a Netlify URL
4. Optional: connect a custom domain (e.g. unitedleathertanners.com)

### Option B — GitHub Pages (Free, good for long term)
1. Create a free GitHub account at github.com
2. Create a new repository named `ult-website`
3. Upload all files (keep folder structure)
4. Go to Settings → Pages → Deploy from main branch
5. Site is live at: https://yourusername.github.io/ult-website

### Option C — cPanel / Web Host (If you have hosting)
1. Log in to your cPanel / hosting control panel
2. Open File Manager → public_html
3. Upload the entire `ult-website` folder contents into public_html
4. Visit your domain — the site is live

---

## Connect the RFQ Form to Email (Recommended)

Currently the form shows a success message. To receive actual emails:

1. Go to https://formspree.io and create a free account
2. Create a new form — you'll get a form endpoint URL like:
   `https://formspree.io/f/xabcdefg`
3. In `index.html`, find the `submitRFQ()` function call in `main.js`
4. Replace the success-only logic with a fetch POST to your Formspree endpoint
5. All RFQ submissions will be emailed to ultannersltd@gmail.com

---

## To Update Content

| What to change              | Where to edit                    |
|-----------------------------|----------------------------------|
| Phone / email / address     | `index.html` (search & replace)  |
| Product specs               | `index.html` — product-specs ul  |
| Colours / styles            | `assets/css/style.css`           |
| Form behaviour              | `assets/js/main.js`              |
| Add new photos              | Drop into `assets/images/`       |
| Change a photo              | Replace the file, keep same name |

---

## SEO Notes
- Page title and meta description are set in `<head>` of `index.html`
- Update `og:image` meta tag if you get a hosted URL
- All images have descriptive `alt` attributes for search indexing
- Headings follow correct H1 → H2 → H3 hierarchy

---

Built for international buyers — 2025
