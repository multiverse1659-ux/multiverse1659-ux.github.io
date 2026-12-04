# Ayush — 3D Artist & Video Editor

<<<<<<< HEAD
# Ayush — 3D Artist & Video Editor

=======
>>>>>>> 55c29cd (Background music, volume slider and song card)
Portfolio website of **Ayush**: 3D renders, animation and color-graded edits made with Blender and DaVinci Resolve.

**Live site:** https://multiverse1659-ux.github.io

## Features

- Gallery of 3D renders and animation videos with a full-screen viewer (keyboard arrows and Esc supported)
- Cursor-reactive scramble text effect on headings and the moving text lines
<<<<<<< HEAD
=======
- Background music with a mute button, a volume slider and a song card (name and cover) on hover; it pauses while a video with sound plays
>>>>>>> 55c29cd (Background music, volume slider and song card)
- Fully responsive, dark theme

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19) with Vite
- TypeScript
- Tailwind CSS v4
- Pre-rendered to plain static HTML at build time, hosted on GitHub Pages

## Run locally

You need [Node.js](https://nodejs.org) 22 or newer.

```sh
git clone https://github.com/multiverse1659-ux/multiverse1659-ux.github.io.git
cd multiverse1659-ux.github.io
npm install --legacy-peer-deps
npm run dev
```

Open the address that the terminal prints.

To build and preview exactly what gets deployed:

```sh
npm run build
python3 -m http.server 8000 --directory dist/client
```

Then open http://localhost:8000.

## Project structure

| Path | What it is |
| --- | --- |
| `src/routes/index.tsx` | The page: hero, work gallery, about, contact, media viewer |
| `src/routes/__root.tsx` | Page title, meta tags and favicon links |
| `src/data/portfolio.ts` | The list of gallery rows and the media in each |
| `src/components/ScrambleText.tsx` | The scramble / cursor text effect |
<<<<<<< HEAD
=======
| `src/components/BackgroundMusic.tsx` | Background music, mute button, volume slider and song card |
>>>>>>> 55c29cd (Background music, volume slider and song card)
| `src/styles.css` | Theme colors, fonts and animations |
| `public/media/` | All photos and videos |
| `public/favicon.svg`, `public/favicon.ico` | Site icon |
| `.github/workflows/deploy.yml` | Builds the site and deploys it to GitHub Pages |

## Add or change work

1. Put the new image or video in `public/media/`.
2. Add it to `src/data/portfolio.ts` (a new row, or inside an existing one). The comment above `MediaRow` in that file explains each row layout.
3. Commit and push to `main`. The site updates by itself in a minute or two.

GitHub blocks single files larger than 100 MB, so compress very large videos first.

<<<<<<< HEAD
### Media files currently used

`race-car.png`, `mustang.png`, `cave.png`, `scope-front.png`, `scope-side.png`, `scope.png`, `sky-room.png`, `scope.mp4`, `mustang.mp4`, `sky-room.mp4`, `chair.mp4`, `portal.mp4`
=======
## Background music

Songs live in `public/media/` as `bg-music-1.m4a` and `bg-music-2.mp3`. Their titles, artists and cover images are listed in the `TRACKS` array at the top of `src/components/BackgroundMusic.tsx`. Edit that list to change songs, and keep each file around 3-8 MB.

Browsers only allow sound after the visitor clicks, taps or presses a key, so the music starts on the first interaction.

### Media files currently used

`race-car.png`, `mustang.png`, `cave.png`, `scope-front.png`, `scope-side.png`, `scope.png`, `sky-room.png`, `scope.mp4`, `mustang.mp4`, `sky-room.mp4`, `chair.mp4`, `portal.mp4`, plus `bg-music-1.m4a` and `bg-music-2.mp3` for the background music
>>>>>>> 55c29cd (Background music, volume slider and song card)

File names are case-sensitive on GitHub Pages and must match the names used in `src/data/portfolio.ts`.

## Deployment

Every push to `main` runs the **Deploy to GitHub Pages** workflow.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Contact

- Instagram: [@multiverse_zero](https://www.instagram.com/multiverse_zero/)
- Email: multiverse1659@gmail.com
