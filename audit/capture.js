const { execSync } = require('child_process');
const { writeFileSync } = require('fs');

// We use chromium-browser --headless with JS injection via a temp HTML
// Since we can't use puppeteer without install, let's use chromium remote debugging

// Actually let's use a simpler approach: use chromium-browser's built-in screenshot
// with different --virtual-time-budget and scroll via URL hash

const { spawnSync } = require('child_process');
const path = require('path');

const url = 'https://www.tedxmontmartre.com/';
const outDir = '/home/csfeir/Documents/TEDX/TEDXXEULIST/audit/screenshots';

// Take full page screenshot
const result = spawnSync('/snap/bin/chromium', [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--window-size=1440,900',
  '--hide-scrollbars',
  '--run-all-compositor-stages-before-draw',
  '--virtual-time-budget=5000',
  `--screenshot=${outDir}/full-page.png`,
  '--force-device-scale-factor=1',
  url
], { timeout: 30000 });

console.log('Exit:', result.status);
if (result.stderr) console.log('STDERR:', result.stderr.toString().slice(-500));
if (result.stdout) console.log('STDOUT:', result.stdout.toString().slice(-200));
