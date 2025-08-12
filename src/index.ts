import { add, greet, delay } from './utils';

// Example usage
console.log(greet('TypeScript Developer'));
console.log(`2 + 3 = ${add(2, 3)}`);

// Async example
delay(1000, 'Done!').then(console.log);