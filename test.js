import fs from 'node:fs';
import path from 'node:path';

const pkgDir = path.resolve('node_modules/@photonengine/realtime-core');
const pkgJsonPath = path.join(pkgDir, 'package.json');

if (!fs.existsSync(pkgJsonPath)) {
  console.error('Package not found at:', pkgJsonPath);
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
console.log('=== package.json summary ===');
console.log({
  name: pkg.name,
  version: pkg.version,
  types: pkg.types,
  typings: pkg.typings,
  exports: pkg.exports
});

function walk(dir, filterFn, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, filterFn, acc);
    } else if (filterFn(full)) {
      acc.push(full);
    }
  }
  return acc;
}

const dtsFiles = walk(pkgDir, (f) => f.endsWith('.d.ts') || f.endsWith('.d.mts'));
console.log(`\n=== Declaration files (${dtsFiles.length}) ===`);
for (const f of dtsFiles.slice(0, 40)) {
  console.log('-', path.relative(pkgDir, f));
}

const pattern = /\b(connect|auth|Auth|Authentication|CustomAuth|parameters|data)\b/;

console.log('\n=== Matching lines in declarations ===');
for (const file of dtsFiles) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const hits = [];
  lines.forEach((line, idx) => {
    if (pattern.test(line)) {
      const start = Math.max(0, idx - 1);
      const end = Math.min(lines.length - 1, idx + 3);
      hits.push({ lineNo: idx + 1, block: lines.slice(start, end + 1).join('\n') });
    }
  });
  if (hits.length > 0) {
    console.log(`\n--- ${path.relative(pkgDir, file)} ---`);
    for (const h of hits.slice(0, 25)) {
      console.log(`[L${h.lineNo}]\n${h.block}\n`);
    }
  }
}
