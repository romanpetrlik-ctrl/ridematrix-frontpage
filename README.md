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

Při pushi na `main` GitHub Action (`.github/workflows/deploy.yml`) spustí build a přes rsync nahraje `dist/` na VPS.

Potřebné GitHub Secrets (Settings → Secrets and variables → Actions):

| Secret | Význam |
| --- | --- |
| `VPS_HOST` | adresa VPS |
| `VPS_USER` | uživatel pro SSH |
| `VPS_PORT` | port SSH (volitelné, výchozí 22) |
| `VPS_PATH` | cílová složka, ze které nginx servíruje web (např. `/var/www/ridematrix`) |
| `VPS_SSH_KEY` | privátní SSH klíč (pouze deploy účet) |

Pozor: rsync používá `--delete`, takže soubory v `VPS_PATH`, které nejsou v `dist/`, budou smazány. Do `VPS_PATH` proto neukládejte nic dalšího.

## Očekávané soubory v assets/

- `assets/img/hero-banner-1200.jpg` – hero banner
- `assets/logo/ridematrix-logo.svg` – logo (text)
- `assets/favicon/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` – favicony