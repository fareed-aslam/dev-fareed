import { portraitRows } from './ascii-portrait-data';

const escapedCharacters = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };

// The generated portrait is static. Keep its spans out of the React tree so
// hydrating the hero does not also reconcile thousands of individual runs.
export const portraitMarkup = {
  __html: portraitRows.map((runs, index) => {
    const row = runs.map((run) => {
      const tone = Number.parseInt(run[0], 16);
      const text = run.slice(1).replace(/[&<>]/g, (character) => escapedCharacters[character]);
      return tone === 0 ? text : `<span style="opacity:${tone / 15}">${text}</span>`;
    }).join('');
    return `<span class="s-ascii-line" style="--row:${index}">${row}\n</span>`;
  }).join(''),
};
