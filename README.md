# Muhammad Ayoub — Executive Portfolio Website

A zero-build, responsive, executive-level personal portfolio website built with semantic HTML5, modern CSS3, and modular vanilla JavaScript. Designed to work **directly by opening `index.html`** or when deployed to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.

## Project Structure

```
portflio/
├── index.html          # Main executive portfolio page
├── cv.html             # Dynamic print-to-PDF CV powered by data/content.js
├── css/
│   └── styles.css      # Design system, palette tokens, responsive layout & animations
├── data/
│   └── content.js      # SINGLE SOURCE OF TRUTH — edit all portfolio content here
├── js/
│   ├── icons.js        # Inline SVG icons (zero external dependencies)
│   ├── dashboard.js    # Interactive sample VfM & performance dashboard
│   ├── map.js          # Interactive Pakistan & Afghanistan geographic map
│   └── app.js          # Section rendering, filtering, search, modals & contact form
└── assets/
    └── README.txt      # Where to drop profile.jpg, CV PDF, and publication PDFs
```

## How to Edit Your Content (No Coding Rebuild Required)

All personal details, employment dates, achievements, projects, skills, certifications, publications, donor exposure, and contact details live inside **`data/content.js`**.

1. **Add your portrait photo:** Save it as `assets/profile.jpg` and set `photoUrl: "assets/profile.jpg"`.
2. **Attach your official PDF CV:** Save it as `assets/Muhammad-Ayoub-CV.pdf` and set `cvFile: "assets/Muhammad-Ayoub-CV.pdf"`. Leave `cvFile: ""` to keep using the dynamic print-to-PDF CV (`cv.html`).
3. **Add email & LinkedIn:** Update `email` and `linkedinUrl` inside `profile`.
4. **Enable live contact form delivery:** Sign up for a free Formspree/Web3Forms endpoint and paste its URL into `profile.formEndpoint`. While blank, the form opens a pre-filled `mailto:` draft when `email` is configured.
5. **Replace placeholders:** Search `data/content.js` for `[Add` or `[Editable` or `[Draft` to fill in exact dates, duty stations, certifications, skill descriptions, and publication PDFs.

## Accuracy Safeguards Built In

- No fabricated employment dates, budgets, certifications, contact URLs, or proficiency scores.
- All highlighted programme count figures have been removed so deliverables are described qualitatively until you choose to add verified figures directly in `data/content.js`.
- The interactive **VfM & Performance Dashboard** carries a prominent **Illustrative Sample Data Only** banner so synthetic demo metrics can never be mistaken for real programme data.
- Donor & partner tiles explicitly state they represent **donor-funded programme exposure, not direct employment**.

## Deployment

Upload the folder as-is to any static host (GitHub Pages, Netlify Drop, Vercel, Cloudflare Pages, or standard web hosting). No `npm install` or build step is required.
