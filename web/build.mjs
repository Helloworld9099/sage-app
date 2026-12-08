import { chmod, cp, mkdir, readdir, rename, rm, mkdtemp, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'practice-phone');
const target = join(root, 'dist');
const allowed = /\.(?:html|css|js|ttf|otf|woff2?|png|jpe?g|svg|gif|webp|ico|txt)$/i;
const build = await mkdtemp(join(root, '.sage-web-'));
try {
  for (const file of ['lessons.html', 'index.html', 'android.html']) {
    if (!(await stat(join(source, file))).isFile()) throw new Error(`Missing SAGE entry: ${file}`);
  }
  const simulator = join(build, 'practice-phone');
  await mkdir(simulator);
  async function copyAssets(from, to) {
    for (const entry of await readdir(from, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      const dest = join(to, entry.name);
      const src = join(from, entry.name);
      if (entry.isDirectory()) {
        await mkdir(dest);
        await copyAssets(src, dest);
      } else if (entry.isFile() && allowed.test(entry.name)) {
        await cp(src, dest);
      }
    }
  }
  await copyAssets(source, simulator);
  await cp(join(root, 'web', 'index.html'), join(build, 'index.html'));
  await rm(target, { recursive: true, force: true });
  await chmod(build, 0o755);
  await rename(build, target);
  console.log('SAGE website built in dist/.');
} finally {
  await rm(build, { recursive: true, force: true });
}
