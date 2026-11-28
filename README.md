# Cyber Hardware Lab

A static reference catalogue of **20 genuine hardware devices** across five disciplines:

- **Network Devices** (4)
- **Hacking & Security Lab Devices** (4)
- **Electronics & Debugging** (4)
- **Radio & Digital Forensics** (4)
- **Hardware Authentication** (4)

Built with plain HTML, CSS, and vanilla JavaScript using relative paths so it runs directly on GitHub Pages (including repository subpaths such as `/cyber-hardware-lab/`) with no Node.js, framework runtime, external CDN, or build step required.

## Repository Structure

```text
.
├── .nojekyll
├── IMAGE-SOURCES.md
├── README.md
├── css/
│   └── styles.css
├── device.html
├── images/
│   └── devices/
├── index.html
└── js/
    ├── app.js
    └── devices.js
```

## Publishing on GitHub Pages

1. Create a new GitHub repository (for example, `cyber-hardware-lab`).
2. Upload all static files and folders **intact** (`index.html`, `device.html`, `.nojekyll`, `css/`, `js/`, `images/`, `README.md`, and `IMAGE-SOURCES.md`) so `index.html` and `.nojekyll` sit at the repository root.
   - If you export a ZIP, unzip it first and upload the contents of the root folder—not an extra nested wrapper folder.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select **main** and **/ (root)**, then click **Save**.
6. Wait ~1–2 minutes for GitHub Pages to publish. Your site will be live at `https://<username>.github.io/cyber-hardware-lab/`.

## Editing Devices & Adding Photos

- **Edit device text or categories:** Open `js/devices.js` and update entries inside `DEVICES` without touching the HTML or CSS layout.
- **Supply pending photos:** Place each exact-model photo in `images/devices/` using the filename shown in the card's "Photo pending" frame (also listed in `IMAGE-SOURCES.md`), then set that device's `image` property in `js/devices.js` from `null` to `"images/devices/<filename>"` and record the source/licence in `IMAGE-SOURCES.md`.
