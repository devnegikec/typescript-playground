/**
 * Adds two numbers
 * @param a - first number
 * @param b - second number
 * @returns sum of a and b
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * Greets a user
 * @param name - user's name
 * @returns greeting message
 */
export function greet(name: string): string {
  return `Hello, ${name}!`;
}

/**
 * Async function that returns after delay
 * @param ms - delay in milliseconds
 * @param value - value to return
 */
export function delay<T>(ms: number, value: T): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}