import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const frames = process.argv.slice(3).map(Number);
const id = process.argv[2];
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const opts = {serveUrl, id, browserExecutable: '/usr/bin/google-chrome', chromiumOptions: {gl: 'swangle'}};
const composition = await selectComposition(opts);
for (const fr of frames) {
  await renderStill({composition, serveUrl, frame: fr, output: `out/st_${fr}.png`, browserExecutable: '/usr/bin/google-chrome', chromiumOptions: {gl: 'swangle'}, scale: 0.5});
  console.log('ok', fr);
}
