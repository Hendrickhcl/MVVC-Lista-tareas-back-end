// ===================================
// INICIALIZACIÓN Y POLYFILLS
// ===================================
import { webcrypto } from 'crypto';

// Asegurar que crypto esté disponible globalmente ANTES de cargar cualquier módulo
if (typeof (globalThis as any).crypto === 'undefined') {
  console.log('🔧 Aplicando polyfill de crypto para AWS Lambda');
  (globalThis as any).crypto = webcrypto;
}

// También agregar para global (por si acaso)
if (typeof (global as any).crypto === 'undefined') {
  (global as any).crypto = webcrypto;
}

console.log('✅ Polyfills aplicados correctamente');
