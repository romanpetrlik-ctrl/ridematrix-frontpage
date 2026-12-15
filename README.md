# ridematrix-frontpage

Statická úvodní stránka RideMatrix generovaná z EJS šablon do složky `dist/`.

## Struktura

```
src/pages/          EJS stránky (každá → samostatné .html)
src/partials/       sdílené části (head, header, footer)
src/data/site.json  obsah stránek
css/                styly
assets/             obrázky, logo, favicony
build.js            build skript
```

## Lokální build

```bash
npm install
npm run build
```

Výstup je v `dist/`. Pro náhled lze použít např. `npx serve dist`.

## Nasazení

Web běží na VPS jako Docker kontejner `ridematrix-frontpage` (nginx servíruje `dist/`). Image se buildí z `Dockerfile`. Doména se připojuje přes Nginx Proxy Manager (`ridematrix-npm`).

Aktualizace na VPS:

```bash
cd /opt/ridematrix-frontpage && git pull
docker build -t ridematrix-frontpage:local .
docker rm -f ridematrix-frontpage 2>/dev/null
docker run -d --name ridematrix-frontpage --restart unless-stopped \
  --network ridematrix-net ridematrix-frontpage:local
```

Kontejner není vystaven na hostitele. NPM ho zpřístupní přes síť `ridematrix-net` (forward host `ridematrix-frontpage`, port 80).

## Očekávané soubory v assets/

- `assets/img/hero-banner-1200.jpg` – hero banner
- `assets/logo/ridematrix-logo.svg` – logo (text)
- `assets/favicon/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` – favicony