'use strict';

// Runs the existing checks with their supported flags. No installs, Adobe host or rendering.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const suites = [
  ['Static audit', ['tests/ae-studio-audit-static.cjs', '.']],
  ['Core and JSON host mocks', ['--test', 'tests/ae-studio-phase1.test.cjs', 'tests/ae-studio-json.test.cjs']],
  ['Living images', ['ae_studio_40dept/_tools/test_living_images.cjs']],
  ['Text mastery', ['--expose-internals', 'ae_studio_40dept/_tools/test_text_mastery.cjs']],
];
for (const [label, args] of suites) {
  console.log('\n=== ' + label + ' ===');
  const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
  if (result.error || result.status !== 0) {
    console.error(label + ' failed: ' + (result.error?.message || result.signal || 'exit ' + result.status));
    process.exit(result.status || 1);
  }
}
console.log('\nAll four suites passed. After Effects and render: not run.');
