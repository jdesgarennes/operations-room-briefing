const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const dom = new JSDOM(html);
const doc = dom.window.document;

assert.strictEqual(doc.title, 'Operations Room Briefing');
assert.strictEqual(doc.querySelector('h1')?.textContent.trim(), 'Operations Room Briefing');

const img = doc.querySelector('img.hero-photo');
assert(img, 'hero image exists');
assert.strictEqual(img.getAttribute('src'), 'assets/operations-room.jpg');
assert.strictEqual(img.getAttribute('alt'), 'A professional standing in an operations room with a phone, equipment racks, cabinets, and workplace gear.');
assert(fs.existsSync(path.join(root, img.getAttribute('src'))), 'photo asset exists');

const text = doc.body.textContent;
assert(text.includes('phone-in-hand command posture'), 'contains key humorous copy');
assert(text.includes('Equipment Stack Confidence'), 'contains metric card copy');
assert(text.includes('Pocket Technology Status'), 'contains professional report copy');
assert(text.includes('breakroom-adjacent command center'), 'contains scene detail copy');

const repoLink = doc.querySelector('a.repo-link');
assert(repoLink, 'repo link exists');
assert.strictEqual(repoLink.getAttribute('href'), 'https://github.com/jdesgarennes/operations-room-briefing');

console.log('Smoke tests passed');
