import { describe, expect, it } from 'vitest';
import { hasActiveSubscription } from './subscription';

describe('portfolio subscription access', () => {
  it('allows a stored subscription and rejects an absent or empty value', () => {
    expect(hasActiveSubscription('active')).toBe(true);
    expect(hasActiveSubscription(null)).toBe(false);
    expect(hasActiveSubscription('')).toBe(false);
  });
});
