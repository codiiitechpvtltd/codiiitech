export function hasActiveSubscription(value: string | null): boolean {
  return value !== null && value.length > 0;
}
