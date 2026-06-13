#!/usr/bin/env node
const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');

function run(cmd, cwd) {
  return execSync(cmd, { cwd, stdio: 'pipe' }).toString().trim();
}

function measureBuild(name, cwd, cmd) {
  console.log(`\n⏱  Measuring ${name} build...`);
  const start = Date.now();
  try {
    run(cmd, cwd);
  } catch (e) {
    console.error(`  ✗ Build failed: ${e.message.slice(0, 120)}`);
    return null;
  }
  const ms = Date.now() - start;
  console.log(`  ✓ ${name}: ${ms}ms (${(ms / 1000).toFixed(2)}s)`);
  return ms;
}

async function measureDevStart(name, cwd, cmd, readyPattern) {
  return new Promise(resolve => {
    console.log(`\n⏱  Measuring ${name} dev server start...`);
    const start = Date.now();
    const proc = spawn('sh', ['-c', cmd], { cwd, stdio: 'pipe' });
    let done = false;

    const check = (data) => {
      const text = data.toString();
      if (!done && readyPattern.test(text)) {
        done = true;
        const ms = Date.now() - start;
        console.log(`  ✓ ${name}: ${ms}ms (${(ms / 1000).toFixed(2)}s)`);
        proc.kill();
        resolve(ms);
      }
    };

    proc.stdout.on('data', check);
    proc.stderr.on('data', check);

    setTimeout(() => {
      if (!done) {
        proc.kill();
        console.log(`  ✗ ${name}: timeout (>15s)`);
        resolve(null);
      }
    }, 15000);
  });
}

async function main() {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  Vite vs Webpack — Performance Benchmark');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

  // Install if needed
  for (const app of ['vite-app', 'webpack-app']) {
    const nm = path.join(ROOT, app, 'node_modules');
    if (!fs.existsSync(nm)) {
      console.log(`\n📦 Installing ${app} dependencies...`);
      run('npm install --silent', path.join(ROOT, app));
    }
  }

  // Dev server cold start
  const viteStart = await measureDevStart(
    'Vite dev start',
    path.join(ROOT, 'vite-app'),
    'npx vite --port 3001',
    /Local.*localhost/i
  );

  const webpackStart = await measureDevStart(
    'Webpack dev start',
    path.join(ROOT, 'webpack-app'),
    'npx webpack serve --mode development',
    /compiled successfully|Project is running/i
  );

  // Production build
  const viteBuild = measureBuild(
    'Vite production build',
    path.join(ROOT, 'vite-app'),
    'npx vite build'
  );

  const webpackBuild = measureBuild(
    'Webpack production build',
    path.join(ROOT, 'webpack-app'),
    'npx webpack --mode production'
  );

  // Results
  console.log('\n');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  RESULTS');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

  const table = [
    ['Metric', 'Vite', 'Webpack', 'Winner'],
    ['─'.repeat(16), '─'.repeat(12), '─'.repeat(12), '─'.repeat(10)],
    [
      'Dev cold start',
      viteStart ? `${viteStart}ms` : 'N/A',
      webpackStart ? `${webpackStart}ms` : 'N/A',
      viteStart && webpackStart ? (viteStart < webpackStart ? `⚡ Vite ${Math.round(webpackStart / viteStart)}x faster` : '📦 Webpack') : '?',
    ],
    [
      'Production build',
      viteBuild ? `${viteBuild}ms` : 'N/A',
      webpackBuild ? `${webpackBuild}ms` : 'N/A',
      viteBuild && webpackBuild ? (viteBuild < webpackBuild ? `⚡ Vite ${Math.round(webpackBuild / viteBuild)}x faster` : '📦 Webpack') : '?',
    ],
  ];

  table.forEach(row => {
    console.log(row.map((c, i) => c.toString().padEnd(i === 0 ? 18 : 14)).join(''));
  });

  console.log('\n');

  // Save results to JSON for the app to display
  const results = {
    timestamp: new Date().toISOString(),
    devStart: { vite: viteStart, webpack: webpackStart },
    build: { vite: viteBuild, webpack: webpackBuild },
  };
  fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 2));
  console.log('📄 Results saved to benchmark/results.json');
}

main().catch(console.error);
