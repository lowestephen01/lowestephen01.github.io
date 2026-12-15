# Creative Portfolio — GitHub Pages

A responsive, static portfolio built with HTML, CSS and vanilla JavaScript. It is ready to publish with GitHub Pages.

## Files

- `index.html` — page structure and project content
- `style.css` — responsive styling
- `script.js` — project filters, image lightbox and mobile navigation
- `assets/` — the three supplied portfolio images
- `assets/videos/video-01.mp4` and `assets/videos/video-02.mp4` — the two video slots in the gallery

## Personalize before publishing

1. In `index.html`, replace `YOUR NAME` with your name.
2. Replace `hello@example.com` with your email address (it appears twice: in the link and visible text).
3. Change the page title, intro text, project titles/descriptions, and footer wording to suit you.
4. Replace or add images in `assets/`, then update the matching image paths and alt text in `index.html` and `script.js`.
5. Add your two video files to `assets/videos/` and name them exactly `video-01.mp4` and `video-02.mp4`. If your videos use another format, update the `<source>` paths and MIME types in `index.html` accordingly. MP4 (H.264) is a broadly compatible choice. Keep video files reasonably compressed so the GitHub repository and page load stay manageable.

The second artwork is displayed as supplied. If you have a higher-resolution or alternate export, you can replace `assets/kendrick-typography.jpg`.

## Preview locally

Open `index.html` in a browser. For a local development server, you can also run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `my-portfolio`).
2. Upload the contents of this folder to the repository's root. Make sure `index.html` is at the root, not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for the deployment to finish. GitHub will show the published URL in the Pages settings.

No build step or package installation is required.

## Notes

- Google Fonts are loaded from Google Fonts when visitors are online; system sans-serif fallbacks are included.
- The contact link uses a standard `mailto:` link.
- All project images are stored locally in `assets/`, so they publish with the site.
