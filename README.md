# Portfolio
<div align="center">

# 🤠 Avdhoot.dev

### *The west is wild. So is my imagination.*

A cinematic, **Red Dead Redemption 2 inspired** one-page developer portfolio, built with nothing but HTML, CSS and vanilla JavaScript.

</div>
---

## 🌵 About the project

Avdhoot.dev is my personal portfolio. Instead of a generic template, the whole site feels like stepping into the world of Red Dead Redemption 2: foggy lighting, drifting dust, worn paper, brass cartridges and an explorer's map that draws my journey as you scroll.

Everything lives on **one scrolling page**, with no framework, no build step and no dependencies.

## ✨ Features

| Section | What you get |
|---|---|
| 🎬 **Home** | Cinematic hero with slow zoom-in, fog, vignette, floating dust particles and a dramatic text reveal |
| 📖 **About** | An old, scratched journal page with faded ghost handwriting and lines that "write themselves" as you scroll |
| 🔫 **Skills** | A rusty, realistic **revolver cylinder** skill selector. Click a cartridge, or use PREV / SPIN / NEXT, to rotate it and load a skill |
| 🧾 **Projects** | One Piece style **wanted posters** with screenshot, tech tags, GitHub and live-demo links |
| 🗺️ **Education** | A **scroll-driven map journey**: a hand-painted red route is drawn from top to bottom while six chapter crests stamp onto the map |
| 📬 **Contact** | Opens a pre-filled Gmail compose window, plus a GitHub link |

### 🎞️ Motion and polish
- Cinematic loading screen (once per session)
- Scroll-triggered reveal animations with `IntersectionObserver`
- Parallax and floating dust on a canvas
- RDR2 location-banner style info panels (black brush smear and script lettering)
- Custom cursor on desktop
- Animated hover states on every card and button
- `prefers-reduced-motion` respected

### 📱 Built for phones too
- Mobile-first layout, tested down to 320 px wide
- Smaller images served to phones
- Heavy effects switched off on small screens
- The map animation pauses while it is off screen

## 🛠️ Tech stack

- **HTML5**, semantic markup
- **CSS3**, custom properties, grid and flexbox, clip-path, masks and blend modes
- **Vanilla JavaScript**, `requestAnimationFrame`, `IntersectionObserver`, scroll-progress maths
- **Inline SVG**, the revolver cylinder and the map route (`stroke-dasharray` / `stroke-dashoffset`)
- **Google Fonts**, Cinzel, Inter, La Belle Aurore, Mrs Saint Delafield

## 📁 Project structure

```text
avdhoot-dev/
├── index.html          # the whole one-page site
├── css/
│   └── style.css       # all styles
├── js/
│   ├── main.js         # loader, reveal, dust, cursor, revolver wheel
│   └── education.js    # scroll-driven map journey
├── assets/
│   └── img/            # hero, backgrounds, map, wear textures
└── README.md
```

## 🚀 Getting started

```bash
# 1. Clone the repo
git clone https://github.com/Avdhoot-Sadavarte/<repo-name>.git
cd <repo-name>

# 2. Open index.html in your browser
#    or run a tiny local server
python -m http.server 8000
# then visit http://localhost:8000
```

## 🎨 Customising

- **Education chapters:** edit the JSON block with `id="chapters"` near the bottom of `index.html`. Each chapter has `place`, `stage`, `title`, `when`, `text` and its `x` / `y` position on the map (in percent).
- **Map image:** replace `assets/img/rdr2-map.jpg` (and `rdr2-map-m.jpg` for phones), then adjust the chapter `x` / `y` values.
- **Skills:** edit the `data-skills` JSON on the `.wheel` element in the `#skills` section (name, level and description).
- **Projects:** edit the three posters in the `#projects` section: title, description, tags, screenshot and links.
- **Contact:** change the Gmail address and the GitHub / LinkedIn links in the `#contact` section.

## 🌐 Deploy

**GitHub Pages**
1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. Your site will be live at `https://avdhoot-sadavarte.github.io/<repo-name>/`.

**Netlify / Vercel:** drag and drop the folder, or connect the repo. No build command is needed.

## ⚠️ Disclaimer

This is a **fan-made, non-commercial** portfolio. *Red Dead Redemption 2* and its characters, artwork and map belong to **Rockstar Games**. This project is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. If you publish this site, please credit Rockstar Games for the game artwork.

## 👤 Author

**Avdhoot**, aspiring developer, building his own path through technology 🤠

- 🐙 GitHub: [@Avdhoot-Sadavarte](https://github.com/Avdhoot-Sadavarte)
- 📧 Email: [Avdhoot.tech.dev@gmail.com](mailto:Avdhoot.tech.dev@gmail.com)

---

<div align="center">

*Every chapter builds the next.* ⭐

If you like this project, consider giving it a star!

</div>
