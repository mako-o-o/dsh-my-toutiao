#!/usr/bin/env node
/** Bundle the DSH Host + Client halves. */
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));

function report(label, file) {
  const rel = path.relative(root, file);
  console.log(`${label.padEnd(7)} ${rel.padEnd(18)} ${(statSync(file).size / 1024).toFixed(1)} KiB`);
}

const hostOut = path.join(root, 'host', 'index.js');
await build({
  entryPoints: [path.join(root, 'src', 'host', 'index.js')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  outfile: hostOut,
  legalComments: 'eof',
  logLevel: 'warning',
});
report('host', hostOut);

const clientEntry = path.join(root, 'src', 'client', 'index.jsx');
if (existsSync(clientEntry)) {
  const clientOut = path.join(root, 'client.js');
  await build({
    entryPoints: [clientEntry],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    target: 'chrome110',
    outfile: clientOut,
    jsx: 'transform',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    define: { 'process.env.NODE_ENV': '"production"' },
    legalComments: 'eof',
    logLevel: 'warning',
  });
  report('client', clientOut);
} else {
  console.log('client  src/client/index.jsx not found — skipped');
}
