import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const required = [
  'index.html','app.js','styles.css','manifest.webmanifest','service-worker.js',
  'privacy.html','terms.html','netlify.toml','assets/icons/icon-192.png','assets/icons/icon-512.png'
];
for (const file of required) await access(file);

execFileSync(process.execPath, ['--check','app.js'], { stdio:'inherit' });
execFileSync(process.execPath, ['--check','service-worker.js'], { stdio:'inherit' });
JSON.parse(await readFile('manifest.webmanifest','utf8'));
const html = await readFile('index.html','utf8');
if (!html.includes('CORTEX')) throw new Error('Product branding missing from index.html');
const app = await readFile('app.js','utf8');
for (const token of ['MediaRecorder','getUserMedia','SpeechRecognition','graph','customThemes']) {
  if (!app.includes(token)) throw new Error(`Expected feature token missing: ${token}`);
}
console.log('Validation passed: syntax, manifest, runtime assets and core feature hooks are present.');
