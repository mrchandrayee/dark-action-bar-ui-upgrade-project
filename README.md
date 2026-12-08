# Dark Action Bar UI Upgrade — Video Screen Recreation

Runnable vanilla HTML/CSS/JavaScript project based on the uploaded 12.03-second video titled **DARK ACTION BAR UI UPGRADE — HTML | CSS | JS**.

## UI shown in the video
The video compares a Basic Action Bar and a glossy Premium Action Bar on a black background.

Both bars contain:
- Like button with `20K` count
- Dislike button
- Share button
- Sparkle / highlights button
- Download button
- More options (three dots)

The Premium Action Bar has a dark glass-like pill container, rounded individual controls, subtle gradient highlights, blur, inner shadows and hover lift effects.

## Visible source code fragments transcribed
The HTML source preview shows the premium section structure and reaction/action groups:
```html
<section class="action-section premium-section">
  <div class="action-bar premium-action-bar">
    <div class="reaction-group">
      <button class="action-btn premium-like-btn" type="button">
        <i data-lucide="thumbs-up"></i>
        <span>20K</span>
      </button>
      <span class="action-divider"></span>
      <button class="action-btn premium-dislike-btn" type="button">
        <i data-lucide="thumbs-down"></i>
      </button>
    </div>
    <div class="action-actions">
      <button class="action-btn" type="button">
        <i data-lucide="share-2"></i>
      </button>
    </div>
  </div>
</section>
```

The CSS preview visibly includes:
```css
.premium-action-bar {
  -webkit-backdrop-filter: blur(18px);
}

.premium-action-bar .action-btn {
  transition: transform 0.3s ease,
    box-shadow 0.3s ease,
    background 0.3s ease;
}

.premium-action-bar .action-btn:hover {
  transform: translateY(-4px) scale(1.035);
  background: linear-gradient(
    145deg, #343434 0%, #1d1d1d 55%, #141414 100%
  );
  box-shadow: 10px 14px 24px rgba(0,0,0,.7),
    -6px -6px 14px rgba(255,255,255,.07);
}
```
A JavaScript preview shows a `createLikeParticles(button)` function with a loop creating multiple `.like-particle` elements and using `Math.sin` / `Math.cos` for particle positions. The small panel is not legible enough to recover the full original function exactly. This project implements working reactions and visual interactions, but does not claim byte-for-byte recovery of that particle function.

## Implemented interactions
- Like toggles and updates the displayed count.
- Dislike toggles and mutually clears Like.
- Share uses native share when available, otherwise copies the page URL when clipboard access is available.
- Sparkle action triggers a small visual highlight and feedback.
- Download saves a small demo text file.
- More menu opens with Save to collection and Report demo actions.
- Responsive layout and reduced-motion support.

## Project structure
```text
dark-action-bar-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Run locally
Open `index.html`, or run:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Limitations
This is a front-end UI demo. Likes and dislikes are local to the current page session; there is no account, API or database. Share depends on browser support. The download action creates a sample text file, not media content. The source preview is small, so remaining code is a reconstruction based on the visible UI and snippets.
