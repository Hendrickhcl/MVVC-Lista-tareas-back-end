import { webcrypto } from 'crypto';

// Polyfill para crypto global en AWS Lambda
if (typeof globalThis.crypto === 'undefined') {
  Object.defineProperty(globalThis, 'crypto', {
    value: webcrypto,
    writable: false,
    configurable: false,
  });
}
