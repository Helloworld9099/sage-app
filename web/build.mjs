import { chmod, cp, mkdir, readdir, rename, rm, mkdtemp, stat, writeFile } from 'node:fs/promises';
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
  const simulator = build;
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
  const endpoint = process.env.SAGE_SUPABASE_URL?.trim() || '';
  const key = process.env.SAGE_SUPABASE_PUBLISHABLE_KEY?.trim() || '';
  if (endpoint || key) {
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(endpoint) || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))
      throw new Error('Set both SAGE_SUPABASE_URL and a Supabase publishable key. Never use a secret key.');
    const vendor = join(simulator, 'vendor');
    await mkdir(vendor);
    const sdk = join(root, 'node_modules', '@supabase', 'supabase-js');
    await cp(join(sdk, 'dist', 'umd', 'supabase.js'), join(vendor, 'supabase-2.120.0.js'));
    await cp(join(sdk, 'LICENSE'), join(vendor, 'supabase-LICENSE.txt'));
    await writeFile(join(simulator, 'sage-account-config.js'), 'window.SageAccountConfig = ' +
      JSON.stringify({url: new URL(endpoint).origin, key}) + ';\n');
  }
  await rm(target, { recursive: true, force: true });
  await chmod(build, 0o755);
  await rename(build, target);
  console.log('SAGE website built in dist/.');
} finally {
  await rm(build, { recursive: true, force: true });
}
