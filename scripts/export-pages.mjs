import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const nextCacheDir = path.join(rootDir, '.next');

function removeIfExists(targetPath) {
  if (fs.existsSync(targetPath)) {
    fs.rmSync(targetPath, { recursive: true, force: true });
  }
}

function copyDirContents(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirContents(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('Cleaning previous static build artifacts...');
removeIfExists(outDir);
removeIfExists(nextCacheDir);

console.log('Building static GitHub Pages export (/, /admin/index.html, /_next)...');
execSync('npx next build', {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    NODE_OPTIONS: '--max-old-space-size=1792',
    NEXT_STATIC_EXPORT: '1',
  },
});

if (!fs.existsSync(outDir)) {
  throw new Error('Static export failed: out/ directory was not created.');
}

// Do not duplicate temporary AI Studio chat attachments into root /assets
removeIfExists(path.join(outDir, 'assets', 'aistudio'));
if (fs.existsSync(path.join(outDir, 'assets')) && fs.readdirSync(path.join(outDir, 'assets')).length === 0) {
  removeIfExists(path.join(outDir, 'assets'));
}

// Clear previously exported root directories before copying fresh build
for (const dirName of ['_next', 'admin', 'images', '_not-found']) {
  removeIfExists(path.join(rootDir, dirName));
}

copyDirContents(outDir, rootDir);

// Ensure root 404.html exists cleanly for GitHub Pages
const notFoundHtml = path.join(rootDir, '_not-found', 'index.html');
const root404Html = path.join(rootDir, '404.html');
if (!fs.existsSync(root404Html) && fs.existsSync(notFoundHtml)) {
  fs.copyFileSync(notFoundHtml, root404Html);
}

// Clean up temporary out/ and .next/ build artifacts
removeIfExists(outDir);
removeIfExists(nextCacheDir);

console.log('Static export synced to repository root: /index.html and /admin/index.html are ready.');
