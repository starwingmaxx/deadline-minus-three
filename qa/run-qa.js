// QA harness: screenshots (desktop+mobile), JS errors, logic tests.
const puppeteer = require('/home/hatch/workspace/bounty/kiroween/verify/node_modules/puppeteer-core');
const fs = require('fs');
const path = require('path');

const DIR = '/home/hatch/workspace/bounty/silicon-valley-buildathon';
const URL = 'file://' + path.join(DIR, 'index.html');
const CHROME = process.env.HOME + '/.cache/puppeteer/chrome/linux-157.0.8103.50/chrome-linux64/chrome';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME, headless: 'new',
    args: ['--no-sandbox', '--disable-gpu']
  });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(URL, { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(DIR, 'qa/desktop.png'), fullPage: true });

  // --- logic tests in page context ---
  const results = await page.evaluate(() => {
    const out = [];
    const DAY = 86400000, now = Date.now();
    const t = (name, cond) => out.push((cond ? 'PASS' : 'FAIL') + ' ' + name);

    t('internal = official - 3d', internalDeadline(now + 10 * DAY) === now + 7 * DAY);
    t('red: past internal, prepared', urgency({ official: now + 1 * DAY, state: 'prepared' }, now) === 'red');
    t('amber: internal within 3d', urgency({ official: now + 5 * DAY, state: 'not-started' }, now) === 'amber');
    t('gray: comfortable', urgency({ official: now + 21 * DAY, state: 'not-started' }, now) === 'gray');
    t('green: confirmed beats red', urgency({ official: now - 1 * DAY, state: 'submitted-confirmed' }, now) === 'green');
    t('countdown future', countdown(now + 2 * DAY + 3 * 3600000, now) === 'in 2d 3h');
    t('countdown past', countdown(now - 5 * 3600000, now) === '5h 0m ago');
    const sorted = sortItems([{ official: now + 9 * DAY }, { official: now + 4 * DAY }]);
    t('sort by internal deadline', sorted[0].official === now + 4 * DAY);
    return out;
  });
  results.forEach(r => console.log(r));

  // --- interaction test: add item, confirm it, check persistence ---
  await page.type('#f-name', 'QA Test Deadline');
  const future = new Date(Date.now() + 4 * 86400000);
  const local = new Date(future.getTime() - future.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  await page.$eval('#f-deadline', (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, local);
  await page.click('#add-form button[type=submit]');
  await new Promise(r => setTimeout(r, 200));
  let state = await page.evaluate(() => ({
    hasQA: document.body.textContent.includes('QA Test Deadline'),
    previewCleared: document.getElementById('internal-preview').textContent === '',
    stored: JSON.parse(localStorage.getItem('deadline-minus-three-v1')).length
  }));
  console.log((state.hasQA ? 'PASS' : 'FAIL') + ' add item renders');
  console.log((state.stored === 5 ? 'PASS' : 'FAIL') + ' localStorage has 5 items (4 seed + 1 added), got ' + state.stored);

  // confirm the QA item (amber: official +4d => internal +1d)
  await page.evaluate(() => {
    const cards = [...document.querySelectorAll('.item')];
    const qa = cards.find(c => c.textContent.includes('QA Test Deadline'));
    qa.querySelector('button[data-act=confirm]').click();
  });
  await new Promise(r => setTimeout(r, 200));
  state = await page.evaluate(() => {
    const stored = JSON.parse(localStorage.getItem('deadline-minus-three-v1'));
    const qa = stored.find(i => i.name === 'QA Test Deadline');
    return { state: qa.state, confirmedAt: !!qa.confirmedAt,
             green: document.getElementById('count-green').textContent };
  });
  console.log((state.state === 'submitted-confirmed' && state.confirmedAt ? 'PASS' : 'FAIL') + ' confirm sets state + timestamp');
  console.log('green count after confirm: ' + state.green);

  // persistence across reload
  await page.reload({ waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 300));
  const persisted = await page.evaluate(() =>
    document.body.textContent.includes('QA Test Deadline'));
  console.log((persisted ? 'PASS' : 'FAIL') + ' item persists across reload');

  // summary counts sanity (seed: 1 red, 1 amber->now green QA, 1 green seed, 1 gray)
  const counts = await page.evaluate(() => ({
    red: document.getElementById('count-red').textContent,
    amber: document.getElementById('count-amber').textContent,
    green: document.getElementById('count-green').textContent
  }));
  console.log('summary counts:', JSON.stringify(counts));

  // mobile screenshot (fresh state look: clear storage first for clean seed view)
  await page.evaluate(() => localStorage.clear());
  await page.setViewport({ width: 375, height: 812 });
  await page.reload({ waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(DIR, 'qa/mobile.png'), fullPage: true });
  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth > document.documentElement.clientWidth);
  console.log((!overflow ? 'PASS' : 'FAIL') + ' no horizontal overflow at 375px');

  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'PASS no JS errors');
  await browser.close();
})().catch(e => { console.error('QA FAILED:', e.message); process.exit(1); });
