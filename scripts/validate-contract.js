/**
 * NirmanSathi Comprehensive Contract Validator
 * Validates canonical PlanData, Finding, and PlanVersion schemas against test fixtures.
 * Verifies rejection of invalid or incomplete schemas.
 */

const fs = require('fs');
const path = require('path');

function validateObject(schema, data, pathPrefix = '') {
  const errors = [];

  // Check type
  if (schema.type === 'object') {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      errors.push(`${pathPrefix}: expected object, got ${typeof data}`);
      return errors;
    }

    // Required fields
    if (schema.required && Array.isArray(schema.required)) {
      for (const field of schema.required) {
        if (data[field] === undefined) {
          errors.push(`${pathPrefix}${field}: is required but missing`);
        }
      }
    }

    // Check properties
    if (schema.properties) {
      for (const [propKey, propSchema] of Object.entries(schema.properties)) {
        if (data[propKey] !== undefined) {
          const subErrors = validateObject(propSchema, data[propKey], `${pathPrefix}${propKey}.`);
          errors.push(...subErrors);
        }
      }
    }
  } else if (Array.isArray(schema.type)) {
    // Union types like ["string", "null"]
    if (data === null) {
      if (!schema.type.includes('null')) {
        errors.push(`${pathPrefix}: null not permitted`);
      }
      return errors;
    }
    const actualType = typeof data;
    if (!schema.type.includes(actualType)) {
      errors.push(`${pathPrefix}: expected one of [${schema.type.join(', ')}], got ${actualType}`);
    }
  } else if (schema.type === 'array') {
    if (!Array.isArray(data)) {
      errors.push(`${pathPrefix}: expected array, got ${typeof data}`);
      return errors;
    }
    if (schema.minItems && data.length < schema.minItems) {
      errors.push(`${pathPrefix}: array length ${data.length} < minItems ${schema.minItems}`);
    }
    if (schema.items) {
      data.forEach((item, idx) => {
        const subErrors = validateObject(schema.items, item, `${pathPrefix}[${idx}].`);
        errors.push(...subErrors);
      });
    }
  } else if (schema.type === 'string') {
    if (typeof data !== 'string') {
      errors.push(`${pathPrefix}: expected string, got ${typeof data}`);
    }
    if (schema.enum && !schema.enum.includes(data)) {
      errors.push(`${pathPrefix}: value "${data}" is not in enum [${schema.enum.join(', ')}]`);
    }
    if (schema.minLength && data.length < schema.minLength) {
      errors.push(`${pathPrefix}: string length ${data.length} < minLength ${schema.minLength}`);
    }
  } else if (schema.type === 'number') {
    if (typeof data !== 'number' || isNaN(data)) {
      errors.push(`${pathPrefix}: expected number, got ${typeof data}`);
    }
    if (schema.minimum !== undefined && data < schema.minimum) {
      errors.push(`${pathPrefix}: number ${data} < minimum ${schema.minimum}`);
    }
    if (schema.maximum !== undefined && data > schema.maximum) {
      errors.push(`${pathPrefix}: number ${data} > maximum ${schema.maximum}`);
    }
  } else if (schema.type === 'integer') {
    if (!Number.isInteger(data)) {
      errors.push(`${pathPrefix}: expected integer, got ${data}`);
    }
    if (schema.minimum !== undefined && data < schema.minimum) {
      errors.push(`${pathPrefix}: integer ${data} < minimum ${schema.minimum}`);
    }
  } else if (schema.type === 'boolean') {
    if (typeof data !== 'boolean') {
      errors.push(`${pathPrefix}: expected boolean, got ${typeof data}`);
    }
  }

  return errors;
}

console.log('================================================================================');
console.log('NIRMANSATHI CONTRACT & SCHEMA VALIDATION SUITE');
console.log('================================================================================');

const ROOT = path.resolve(__dirname, '..');
const planSchema = JSON.parse(fs.readFileSync(path.join(ROOT, 'contract/plan.schema.json'), 'utf8'));
const findingSchema = JSON.parse(fs.readFileSync(path.join(ROOT, 'contract/finding.schema.json'), 'utf8'));
const versionSchema = JSON.parse(fs.readFileSync(path.join(ROOT, 'contract/version.schema.json'), 'utf8'));

let testsPassed = 0;
let testsFailed = 0;

// Test 1: Ground truth sample_plan_data.json
console.log('\n[TEST 1] Validating samples/sample_plan_data.json:');
const samplePlan = JSON.parse(fs.readFileSync(path.join(ROOT, 'samples/sample_plan_data.json'), 'utf8'));
const t1Errors = validateObject(planSchema, samplePlan);
if (t1Errors.length === 0) {
  console.log('  ✓ PASS: sample_plan_data.json complies with plan.schema.json');
  testsPassed++;
} else {
  console.error('  ✗ FAIL: Errors:', t1Errors);
  testsFailed++;
}

// Test 2: Valid fixture valid_plan.json
console.log('\n[TEST 2] Validating samples/fixtures/valid_plan.json:');
const validPlanFix = JSON.parse(fs.readFileSync(path.join(ROOT, 'samples/fixtures/valid_plan.json'), 'utf8'));
const t2Errors = validateObject(planSchema, validPlanFix);
if (t2Errors.length === 0) {
  console.log('  ✓ PASS: valid_plan.json complies with plan.schema.json');
  testsPassed++;
} else {
  console.error('  ✗ FAIL: Errors:', t2Errors);
  testsFailed++;
}

// Test 3: Negative validation invalid_missing_fields.json
console.log('\n[TEST 3] Negative Test: samples/fixtures/invalid_missing_fields.json:');
const invalidMissingFix = JSON.parse(fs.readFileSync(path.join(ROOT, 'samples/fixtures/invalid_missing_fields.json'), 'utf8'));
const t3Errors = validateObject(planSchema, invalidMissingFix);
if (t3Errors.length > 0) {
  console.log(`  ✓ PASS: Correctly rejected with ${t3Errors.length} missing field errors.`);
  console.log(`    Caught: ${t3Errors.slice(0, 3).join(', ')}...`);
  testsPassed++;
} else {
  console.error('  ✗ FAIL: Incomplete fixture was unexpectedly accepted!');
  testsFailed++;
}

// Test 4: Negative validation invalid_negative_dimensions.json
console.log('\n[TEST 4] Negative Test: samples/fixtures/invalid_negative_dimensions.json:');
const invalidNegFix = JSON.parse(fs.readFileSync(path.join(ROOT, 'samples/fixtures/invalid_negative_dimensions.json'), 'utf8'));
const t4Errors = validateObject(planSchema, invalidNegFix);
if (t4Errors.length > 0) {
  console.log(`  ✓ PASS: Correctly rejected with ${t4Errors.length} negative/invalid dimension errors.`);
  testsPassed++;
} else {
  console.error('  ✗ FAIL: Negative dimensions fixture was unexpectedly accepted!');
  testsFailed++;
}

// Test 5: Valid finding fixture
console.log('\n[TEST 5] Validating samples/fixtures/valid_finding.json:');
const validFindingFix = JSON.parse(fs.readFileSync(path.join(ROOT, 'samples/fixtures/valid_finding.json'), 'utf8'));
const t5Errors = validateObject(findingSchema, validFindingFix);
if (t5Errors.length === 0) {
  console.log('  ✓ PASS: valid_finding.json complies with finding.schema.json');
  testsPassed++;
} else {
  console.error('  ✗ FAIL: Errors:', t5Errors);
  testsFailed++;
}

// Test 6: Valid version fixture
console.log('\n[TEST 6] Validating samples/fixtures/valid_version.json:');
const validVersionFix = JSON.parse(fs.readFileSync(path.join(ROOT, 'samples/fixtures/valid_version.json'), 'utf8'));
const t6Errors = validateObject(versionSchema, validVersionFix);
if (t6Errors.length === 0) {
  console.log('  ✓ PASS: valid_version.json complies with version.schema.json');
  testsPassed++;
} else {
  console.error('  ✗ FAIL: Errors:', t6Errors);
  testsFailed++;
}

console.log('\n================================================================================');
console.log(`VALIDATION RESULTS: ${testsPassed} Passed | ${testsFailed} Failed`);
console.log('================================================================================');

if (testsFailed === 0) {
  console.log('CONTRACT VALIDATION: 100% SUCCESS');
  process.exit(0);
} else {
  console.error('CONTRACT VALIDATION: FAILED');
  process.exit(1);
}
