import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read the main HTML file
const htmlPath = path.join(__dirname, 'dist/public/index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Read CSS file
const cssDir = path.join(__dirname, 'dist/public/assets');
const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
if (cssFiles.length > 0) {
  const cssPath = path.join(cssDir, cssFiles[0]);
  const css = fs.readFileSync(cssPath, 'utf8');
  // Replace CSS link with inline style
  html = html.replace(
    /<link[^>]*href="\/assets\/[^"]*\.css"[^>]*>/g,
    `<style>${css}</style>`
  );
}

// Read JS file
const jsFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.js'));
if (jsFiles.length > 0) {
  const jsPath = path.join(cssDir, jsFiles[0]);
  const js = fs.readFileSync(jsPath, 'utf8');
  // Replace JS script with inline script
  html = html.replace(
    /<script[^>]*src="\/assets\/[^"]*\.js"[^>]*><\/script>/g,
    `<script>${js}</script>`
  );
}

// Write bundle
const bundlePath = path.join(__dirname, 'bundle.html');
fs.writeFileSync(bundlePath, html, 'utf8');
console.log(`Bundle created: ${bundlePath}`);
console.log(`Size: ${(fs.statSync(bundlePath).size / 1024).toFixed(2)} KB`);
