const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

module.exports = async function buildPortrait(tones) {
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const candidates = [];
  const rows = tones.map((runs, y) => {
    let column = 0;
    const spans = runs.map(run => {
      const left = column;
      for (const glyph of run.text) {
        if (glyph !== ' ' && run.tone > 1) candidates.push([column, y, run.tone]);
        column++;
      }
      return run.tone ? `<tspan x="${left * 6}" fill-opacity="${(run.tone / 15).toFixed(3)}">${escape(run.text)}</tspan>` : '';
    }).join('');
    return `<text y="${y * 10 + 8}">${spans}</text>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="1040" viewBox="0 0 960 1040"><g fill="#f0f3e9" font-family="Courier New,monospace" font-size="10" font-weight="700" xml:space="preserve" style="white-space:pre">${rows}</g></svg>`;
  await sharp(Buffer.from(svg)).resize(720, 780).webp({ quality: 82, alphaQuality: 80, effort: 6 }).toFile(path.join(__dirname, '../public/art/fareed-ascii.webp'));
  const count = Math.min(640, candidates.length);
  const points = Array.from({ length: count }, (_, index) => candidates[Math.floor(index * candidates.length / count)]);
  await fs.writeFile(path.join(__dirname, '../app/portrait-particle-data.js'), `// Generated sample positions from the ASCII portrait.\nexport const portraitPoints = ${JSON.stringify(points)};\n`);
  console.log(`Built cached ASCII artwork and ${points.length} particle positions.`);
};
