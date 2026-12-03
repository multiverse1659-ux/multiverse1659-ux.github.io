# GitHub Pages par host karna

1. GitHub par naya **public** repo banao. Naam `<tumhara-username>.github.io` rakho (tab site root par khulegi: https://<username>.github.io).
2. `public/media/` mein apni 12 files daalo (naam `public/media/README.md` ki table jaise hone chahiye).
3. Is poore folder ko us repo ke `main` branch par push karo.
4. Repo mein **Settings -> Pages -> Build and deployment -> Source: GitHub Actions** select karo.
5. **Actions** tab mein "Deploy to GitHub Pages" run hota dikhega. 1-2 minute baad site live.

Aage se kuch bhi `main` par push karoge to site apne aap update ho jayegi.

Local test: `npm install --legacy-peer-deps && npm run build`, phir `dist/client` folder kisi bhi static server se kholo.
