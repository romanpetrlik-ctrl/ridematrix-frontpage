const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const root = __dirname;
const srcDir = path.join(root, 'src');
const pagesDir = path.join(srcDir, 'pages');
const outDir = path.join(root, 'dist');
const staticDirs = ['css', 'assets'];

const site = JSON.parse(fs.readFileSync(path.join(srcDir, 'data', 'site.json'), 'utf8'));

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.ejs'))) {
  const templatePath = path.join(pagesDir, file);
  const html = ejs.render(fs.readFileSync(templatePath, 'utf8'), { site }, { filename: templatePath });
  fs.writeFileSync(path.join(outDir, file.replace(/\.ejs$/, '.html')), html);
}

for (const dir of staticDirs) {
  const from = path.join(root, dir);
  if (fs.existsSync(from)) {
    fs.cpSync(from, path.join(outDir, dir), { recursive: true });
  }
}

const publicDir = path.join(root, 'public');
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, outDir, { recursive: true });
}

console.log(`Build hotov: ${outDir}`);
