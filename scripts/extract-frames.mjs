#!/usr/bin/env node
/**
 * Turn a video into scroll frames for the home hero, using the installed Google Chrome (no ffmpeg needed).
 *
 *   npm run frames -- path/to/video.mp4 [frames=150] [width=1600] [quality=0.78] [folder=hero]
 *
 * Writes public/frames/<folder>/0001.webp … and replaces any frames already there.
 * Desktop (16:9) video → folder `hero`; phone (9:16) video → folder `hero-mobile` (used on portrait screens).
 * 120–180 frames is the sweet spot: smooth on scroll, still light (≈ 60–120 KB each at 1600px).
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const [video, framesArg = '150', widthArg = '1600', qualityArg = '0.78', folder = 'hero'] = process.argv.slice(2);
if (!video || !fs.existsSync(video)) {
  console.error('Usage: npm run frames -- path/to/video.mp4 [frames] [width] [quality]');
  process.exit(1);
}
const FRAMES = Number(framesArg), WIDTH = Number(widthArg), QUALITY = Number(qualityArg);
const out = path.join(process.cwd(), 'public/frames', folder.replace(/[^a-z0-9-]/gi, ''));
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// Serve the video with Range support (Chrome needs it to jump to a time)
const size = fs.statSync(video).size;
const type = video.toLowerCase().endsWith('.webm') ? 'video/webm' : video.toLowerCase().endsWith('.mov') ? 'video/quicktime' : 'video/mp4';
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end('<video id="v" muted playsinline preload="auto" src="/v"></video><canvas id="c"></canvas>');
  }
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  const head = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Access-Control-Allow-Origin': '*' };
  if (m) {
    const start = m[1] ? Number(m[1]) : 0, end = m[2] ? Number(m[2]) : size - 1;
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
    fs.createReadStream(video, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { ...head, 'Content-Length': size });
    fs.createReadStream(video).pipe(res);
  }
}).listen(0);
const port = server.address().port;

const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage();
page.setDefaultTimeout(60000);
await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded' });
const duration = await page.evaluate(() => new Promise((ok, fail) => {
  const v = document.getElementById('v');
  v.onloadeddata = () => {
    if (Number.isFinite(v.duration)) return ok(v.duration);
    // some recordings do not state their length: jump far ahead to make the browser work it out
    v.ondurationchange = () => { if (Number.isFinite(v.duration)) { v.ondurationchange = null; v.currentTime = 0; ok(v.duration); } };
    v.currentTime = 1e7;
  };
  v.onerror = () => fail(new Error('Chrome can not play this video: export it as MP4 (H.264) or WebM'));
  if (v.readyState >= 2) v.onloadeddata();
}));
console.log(`video ${duration.toFixed(1)}s → ${FRAMES} frames at ${WIDTH}px`);

for (let i = 0; i < FRAMES; i++) {
  const t = Math.min(duration - 0.05, (i / (FRAMES - 1)) * duration);
  const data = await page.evaluate((t, W, Q) => new Promise(ok => {
    const v = document.getElementById('v'), c = document.getElementById('c');
    v.onseeked = () => {
      c.width = Math.min(W, v.videoWidth);
      c.height = Math.round(c.width * v.videoHeight / v.videoWidth);
      c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      ok(c.toDataURL('image/webp', Q).split(',')[1]);
    };
    v.currentTime = t;
  }), t, WIDTH, QUALITY);
  fs.writeFileSync(path.join(out, `${String(i + 1).padStart(4, '0')}.webp`), Buffer.from(data, 'base64'));
  if ((i + 1) % 25 === 0 || i === FRAMES - 1) console.log(`  ${i + 1}/${FRAMES}`);
}
await browser.close();
server.close();
const kb = fs.readdirSync(out).reduce((s, f) => s + fs.statSync(path.join(out, f)).size, 0) / 1024;
console.log(`done: ${out} (${(kb / 1024).toFixed(1)} MB total)`);
