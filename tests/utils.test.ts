import { add, greet, delay } from '../src/utils';

describe('Utils', () => {
  describe('add()', () => {
    it('should add two numbers correctly', () => {
      expect(add(2, 3)).toBe(5);
      expect(add(-1, 1)).toBe(0);
    });
  });

  describe('greet()', () => {
    it('should return personalized greeting', () => {
      expect(greet('Alice')).toBe('Hello, Alice!');
    });
  });

  describe('delay()', () => {
    it('should resolve after delay', async () => {
      const start = Date.now();
      const result = await delay(100, 'test');
      const duration = Date.now() - start;
      
      expect(result).toBe('test');
      expect(duration).toBeGreaterThanOrEqual(100);
    });
  });
});