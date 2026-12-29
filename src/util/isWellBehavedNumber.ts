import type { float64 } from '@verifyscript/core';
/**
 * @ensures number: implies(typeof n === 'number', result === Number.isFinite(n))
 * @ensures other: implies(typeof n !== 'number', !result)
 */
export function isWellBehavedNumber(n: unknown): n is float64 {
  return Number.isFinite(n);
}

/**
 * @ensures result === (typeof n === 'number' && Number.isFinite(n) && n > 0)
 */
export function isPositiveNumber(n: unknown): n is float64 {
  return typeof n === 'number' && n > 0 && Number.isFinite(n);
}
