/**
 * Environment Variable Validator
 * Validates presence of runtime environment variables without exposing secrets.
 */

export interface EnvValidationResult {
  valid: boolean;
  missingVariables: string[];
  warnings: string[];
}

const REQUIRED_SERVER_VARS = [
  'GEMINI_API_KEY',
  'GEMINI_PLAN_MODEL',
  'GEMINI_EXPLAIN_MODEL'
];

const REQUIRED_FIREBASE_VARS = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID'
];

export function validateEnvironment(env: Record<string, string | undefined>): EnvValidationResult {
  const missingVariables: string[] = [];
  const warnings: string[] = [];

  for (const v of REQUIRED_SERVER_VARS) {
    if (!env[v]) {
      missingVariables.push(v);
    }
  }

  for (const v of REQUIRED_FIREBASE_VARS) {
    if (!env[v]) {
      warnings.push(`Client Firebase variable ${v} is unset (needed for frontend hosting)`);
    }
  }

  return {
    valid: missingVariables.length === 0,
    missingVariables,
    warnings
  };
}
