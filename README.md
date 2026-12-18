# Mohamed Sameeh Khodier — Engineering Portfolio

Pure HTML, CSS, and vanilla JavaScript single-page engineering portfolio (no frameworks or build bundlers required — deploys directly to GitHub Pages).

## Folder Structure

```text
engineering-portfolio/
├── index.html              # Page layout, Hero, Stat Strip, Skills & Contact
├── styles.css              # Dark navy/cyan theme, modal, lightbox & responsive layout
├── script.js               # 19 projects data, discipline filters, modal & gallery logic
├── media-manifest.js       # Auto-generated list of all project photos & videos
├── build-manifest.js       # Node script that scans assets/projects/ and updates media-manifest.js
└── assets/
    ├── CV.pdf              # Linked directly to the "Download CV" button
    └── projects/
        ├── 1_College/
        ├── 2_Team_AUR/
        ├── 3_Academy/
        └── 4_Trainings/
```

## How to Add or Replace Media

1. Drop any new photos (`.jpg`, `.jpeg`, `.png`, `.webp`), videos (`.mp4`, `.webm`, `.mov`), or certificate images into the matching subfolder under `assets/projects/` (filenames containing `cert` or `screenshot` automatically appear first in project modals).
2. Run the manifest generator from inside `engineering-portfolio/`:

```powershell
node build-manifest.js
```

This scans every subfolder in `assets/projects/` and refreshes `media-manifest.js` automatically without breaking any links.

## Updating Your CV

Replace `assets/CV.pdf` with your latest CV file (keeping the exact filename `CV.pdf`).

## Deploying to GitHub Pages

1. Create a GitHub repository and push the contents of `engineering-portfolio/` to the `main` branch.
2. Open **Settings → Pages** in the repository, select **Deploy from a branch** (`main` / `/(root)`), and save.
3. Your live site will publish in a minute at `https://<username>.github.io/<repo-name>/`.
