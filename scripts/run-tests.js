/**
 * Master Test Runner for NirmanSathi
 * Executes contract validation, sample verification, and safety audit.
 */

const { execSync } = require('child_process');
const path = require('path');

const scripts = [
  { name: 'Contract & Schema Validation', file: 'validate-contract.js' },
  { name: 'Ground Truth Sample Verification (/check-sample)', file: 'check-sample.js' },
  { name: 'Workspace Safety & Security Audit (/safety-audit)', file: 'safety-audit.js' }
];

console.log('================================================================================');
console.log('NIRMANSATHI MASTER TEST SUITE RUNNER');
console.log('================================================================================');

let totalPassed = 0;
let totalFailed = 0;

for (const s of scripts) {
  console.log(`\n>>> Running: ${s.name} (${s.file}) ...`);
  const scriptPath = path.resolve(__dirname, s.file);
  try {
    const output = execSync(`node "${scriptPath}"`, { encoding: 'utf8' });
    console.log(output);
    totalPassed++;
  } catch (err) {
    console.error(`✗ FAILED: ${s.name}`);
    if (err.stdout) console.error(err.stdout);
    if (err.stderr) console.error(err.stderr);
    totalFailed++;
  }
}

console.log('\n================================================================================');
console.log(`TEST SUITE SUMMARY: ${totalPassed} Passed | ${totalFailed} Failed`);
console.log('================================================================================');

if (totalFailed === 0) {
  console.log('ALL TESTS PASSED: Ready for Step Acceptance.');
  process.exit(0);
} else {
  console.error('TEST SUITE FAILED');
  process.exit(1);
}
