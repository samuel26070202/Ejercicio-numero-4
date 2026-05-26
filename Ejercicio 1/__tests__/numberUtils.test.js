const { factorial, isPrime, clamp } = require('../src/numberUtils');

describe('numberUtils', () => {

  describe('factorial()', () => {
    it('devuelve el factorial de un número entero positivo (caso normal)', () => {
      expect(factorial(5)).toBe(120);
      expect(factorial(3)).toBe(6);
    });

    it('devuelve 1 cuando n es 0', () => {
      expect(factorial(0)).toBe(1);
    });

    it('lanza RangeError si n es un número negativo', () => {
      expect(() => factorial(-5)).toThrow(RangeError);
    });

    it('lanza TypeError si n no es un entero (decimal o string)', () => {
      expect(() => factorial(4.5)).toThrow(TypeError);
      expect(() => factorial('5')).toThrow(TypeError);
    });
  });

  describe('isPrime()', () => {
    it('devuelve true para números primos conocidos', () => {
      expect(isPrime(2)).toBe(true);
      expect(isPrime(3)).toBe(true);
      expect(isPrime(11)).toBe(true);
    });

    it('devuelve false para números compuestos (no primos)', () => {
      expect(isPrime(4)).toBe(false);
      expect(isPrime(9)).toBe(false);
    });

    it('devuelve false para 0 y 1', () => {
      expect(isPrime(0)).toBe(false);
      expect(isPrime(1)).toBe(false);
    });

    it('devuelve false para números negativos', () => {
      expect(isPrime(-7)).toBe(false);
    });
  });

  describe('clamp()', () => {
    it('devuelve el propio valor si está dentro del rango', () => {
      expect(clamp(5, 1, 10)).toBe(5);
    });

    it('devuelve min si el valor es menor que el mínimo', () => {
      expect(clamp(-2, 1, 10)).toBe(1);
    });

    it('devuelve max si el valor es mayor que el máximo', () => {
      expect(clamp(15, 1, 10)).toBe(10);
    });

    it('funciona correctamente en los límites (min y max exactos)', () => {
      expect(clamp(1, 1, 10)).toBe(1);
      expect(clamp(10, 1, 10)).toBe(10);
    });

    it('funciona correctamente si min y max son iguales', () => {
      expect(clamp(5, 5, 5)).toBe(5);
      expect(clamp(10, 5, 5)).toBe(5);
    });

    it('lanza RangeError si min es mayor que max', () => {
      expect(() => clamp(5, 10, 1)).toThrow(RangeError);
    });
  });

});