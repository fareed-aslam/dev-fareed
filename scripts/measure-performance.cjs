const { chromium } = require('@playwright/test');
const fs = require('node:fs');

(async () => {
  const url = process.argv[2] || 'http://localhost:3021';
  const label = process.argv[3] || 'current';
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const client = await page.context().newCDPSession(page);
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.addInitScript(() => {
      window.measuredTasks = [];
      new PerformanceObserver(list => window.measuredTasks.push(...list.getEntries().map(e => ({ start: e.startTime, duration: e.duration })))).observe({ type: 'longtask', buffered: true });
    });
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
    const htmlBytes = (await response.body()).length;
    await page.waitForTimeout(2200);
    const summary = await page.evaluate(async () => {
      const nodes = document.querySelectorAll('*').length;
      const portraitNodes = document.querySelector('.s-portrait-art').querySelectorAll('*').length;
      const startupTasks = window.measuredTasks.slice();
      const started = performance.now();
      const frames = [];
      let last = started;
      const trigger = document.querySelector('.s-portrait-toggle');
      trigger.click();
      setTimeout(() => trigger.click(), 650);
      setTimeout(() => trigger.click(), 1050);
      await new Promise(resolve => {
        function tick(now) {
          frames.push(now - last); last = now;
          if (now - started < 2300) requestAnimationFrame(tick); else resolve();
        }
        requestAnimationFrame(tick);
      });
      const ordered = [...frames].sort((a,b) => a-b);
      return {
        nodes, portraitNodes,
        startupLongTasks: startupTasks.length,
        startupBlockedMs: Math.round(startupTasks.reduce((sum,t) => sum + t.duration,0)),
        hoverLongTasks: window.measuredTasks.filter(t => t.start >= started).length,
        frameP95Ms: Math.round(ordered[Math.floor(ordered.length * .95)]),
        worstFrameMs: Math.round(Math.max(...frames)),
        framesOver50Ms: frames.filter(t => t > 50).length,
      };
    });
    const report = { label, url, cpuThrottle: 4, htmlBytes, ...summary };
    fs.mkdirSync('.test-artifacts', { recursive: true });
    fs.writeFileSync(`.test-artifacts/performance-${label}.json`, JSON.stringify(report,null,2));
    console.log(JSON.stringify(report,null,2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
