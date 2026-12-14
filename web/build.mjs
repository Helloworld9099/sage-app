import { chmod, cp, mkdir, readdir, readFile, rename, rm, mkdtemp, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'practice-phone');
const target = join(root, 'dist');
const allowed = /\.(?:html|css|js|ttf|otf|woff2?|png|jpe?g|svg|gif|webp|ico|txt)$/i;
const build = await mkdtemp(join(root, '.sage-web-'));
try {
  for (const file of ['lessons.html', 'index.html', 'android.html', 'account.html', 'privacy.html', 'terms.html', 'support.html', 'data-rights.html']) {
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
  // Publish web-only styling and social assets without altering the practice
  // source shared with the standalone simulator.
  for (const asset of ['site-polish.css', 'share-card.png']) await cp(join(root, 'web', asset), join(simulator, asset));
  const origin = 'https://sage-learning-web.vercel.app';
  // These paths are for the web build only. Native source retains file-based routes.
  const routes = new Map([['index','/'], ['android','/lessons-android'], ['lessons','/lessons'], ['account','/account'], ['privacy','/privacy'], ['terms','/terms'], ['support','/support'], ['data-rights','/data-rights']]);
  for (const file of await readdir(simulator)) {
    if (!/\.(html|js)$/.test(file)) continue;
    const entry = join(simulator, file);
    const before = await readFile(entry, 'utf8');
    let after = before.replace(/\.\/(index|android|lessons|account|privacy|terms|support|data-rights)\.html\b/g, (_, name) => routes.get(name));
    if (after !== before) await writeFile(entry, after);
  }
  const description = 'Build confidence with a pretend iPhone or Android. Practice real phone skills without changing anything on your own phone.';
  for (const file of ['index.html', 'android.html', 'lessons.html', 'account.html']) {
    const entry = join(simulator, file);
    const page = await readFile(entry, 'utf8');
    let extra = '<link rel="stylesheet" href="./site-polish.css?v=2">';
    {
      const canonical = origin + routes.get(file.slice(0, -5));
      const image = origin + '/share-card.png';
      extra += [
        '<link rel="canonical" href="' + canonical + '">',
        '<meta name="description" content="' + description + '">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="SAGE">',
        '<meta property="og:title" content="SAGE | Practice phone skills">',
        '<meta property="og:description" content="' + description + '">',
        '<meta property="og:url" content="' + canonical + '">',
        '<meta property="og:image" content="' + image + '">',
        '<meta property="og:image:type" content="image/png">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="Sage, a smiling green leaf, stands beside the words Practice phone skills.">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="SAGE | Practice phone skills">',
        '<meta name="twitter:description" content="' + description + '">',
        '<meta name="twitter:image" content="' + image + '">',
        '<meta name="twitter:image:alt" content="Sage, a smiling green leaf, stands beside the words Practice phone skills.">'
      ].join('');
    }
    if (!page.includes('</head>')) throw new Error('Missing HTML head: ' + file);
    await writeFile(entry, page.replace('</head>', extra + '</head>'));
  }
  // Legal/support pages share the same document-transition opt-in, without
  // inheriting the learning page's social metadata.
  for (const name of ['privacy', 'terms', 'support', 'data-rights']) {
    const entry = join(simulator, name + '.html');
    const page = await readFile(entry, 'utf8');
    if (!page.includes('</head>')) throw new Error('Missing HTML head: ' + name);
    await writeFile(entry, page.replace('</head>', '<link rel="stylesheet" href="./site-polish.css?v=2"></head>'));
  }
  const endpoint = process.env.SAGE_SUPABASE_URL?.trim() || '';
  const key = process.env.SAGE_SUPABASE_PUBLISHABLE_KEY?.trim() || '';
  if (endpoint || key) {
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(endpoint) || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))
      throw new Error('Set both SAGE_SUPABASE_URL and a Supabase publishable key. Never use a secret key.');
    const vendor = join(simulator, 'vendor');
    await mkdir(vendor, {recursive: true});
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
