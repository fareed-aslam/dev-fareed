// Convert the supplied portrait into a text asset; no photo is shipped to visitors.
const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');

async function generate() {
  const source = process.argv[2];
  if (!source) throw new Error('Pass the source portrait path.');
  const columns = 160;
  const rows = 104;
  const { data } = await sharp(source)
    .extract({ left: 150, top: 30, width: 1100, height: 1250 })
    .resize(columns, rows, { fit: 'fill' })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const ramp = '.:-=+*#%@';
  // Preserve the photo's thin, softly rounded rectangular frames. Rasterize one
  // contour onto the character grid and mirror it so both lenses stay identical.
  // Separate source-pixel traces can round to different shapes at ASCII scale.
  const frame = new Map();
  const lens = [[48, 42], [53, 41], [68, 41], [74, 42], [76, 43], [76, 46], [75, 50], [74, 52], [72, 53], [52, 53], [49, 52], [48, 50], [47, 46], [46, 43], [48, 42]];
  function strokePath(points, mirror = false) {
    for (let i = 1; i < points.length; i++) {
      const [ax, ay] = points[i - 1], [bx, by] = points[i];
      const dx = bx - ax, dy = by - ay;
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      const char = Math.abs(dy) < Math.abs(dx) * .45 ? '-' : Math.abs(dx) < Math.abs(dy) * .45 ? '|' : dx * dy > 0 ? '\\' : '/';
      for (let step = 0; step <= steps; step++) {
        const x = Math.round(ax + dx * step / steps);
        const y = Math.round(ay + dy * step / steps);
        frame.set(`${x}:${y}`, char);
        if (mirror) frame.set(`${163 - x}:${y}`, char === '/' ? '\\' : char === '\\' ? '/' : char);
      }
    }
  }
  strokePath(lens, true);
  strokePath([[77, 43], [80, 42], [83, 42], [86, 43]]);
  strokePath([[46, 44], [42, 45], [38, 46]], true);
  const frameStroke = (x, y) => frame.get(`${x}:${y}`);
  const tones = [];
  for (let y = 0; y < rows; y++) {
    const runs = [];
    for (let x = 0; x < columns; x++) {
      const offset = (y * columns + x) * 3;
      const [r, g, b] = data.subarray(offset, offset + 3);
      let light = (r * .2126 + g * .7152 + b * .0722) / 255;
      // Soften the downsampled lower-rim shadow without changing the lens shape.
      const lensX = x <= 81 ? x : 163 - x;
      if (lensX >= 49 && lensX <= 74 && y >= 52 && y <= 56) {
        const blend = Math.max(0, 1 - Math.abs(y - 54) / 3) * .3;
        light += Math.max(0, .62 - light) * blend;
      }
      const background = Math.min(r, g, b) > 240;
      const stroke = frameStroke(x, y);
      const tone = stroke ? (y >= 50 ? 12 : 15) : background ? 0 : Math.max(2, Math.round(Math.pow(light, .8) * 15));
      const char = stroke === '-' && y >= 50 ? '=' : stroke || (background ? ' ' : ramp[Math.round(light * (ramp.length - 1))]);
      if (runs.at(-1)?.tone === tone) runs.at(-1).text += char;
      else runs.push({ tone, text: char });
    }
    tones.push(runs.map(({ tone, text }) => tone.toString(16) + text));
  }
  await fs.writeFile(path.join(__dirname, '../app/ascii-portrait-data.js'),
    `// Generated from Fareed's supplied portrait by scripts/generate-ascii.cjs.\n// Each run begins with a hexadecimal tone followed by its characters.\nexport const portraitRows = [\n${tones.map(line => '  ' + JSON.stringify(line)).join(',\n')}\n];\n`);
  console.log(`Generated ${columns} x ${rows} ASCII portrait.`);
}
generate().catch(error => { console.error(error); process.exitCode = 1; });
