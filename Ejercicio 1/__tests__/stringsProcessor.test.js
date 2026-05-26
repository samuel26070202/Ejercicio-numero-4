const { maskEmail, reverseWords, extractHashtags } = require('../src/stringProcessor');

describe('stringProcessor', () => {

  describe('maskEmail()', () => {
    it('oculta el centro del nombre de usuario en un email normal', () => {
      expect(maskEmail('sergio@gmail.com')).toBe('s****o@gmail.com');
      expect(maskEmail('juan@outlook.com')).toBe('j**n@outlook.com');
    });

    it('devuelve el email sin cambios si el usuario tiene solo 1 carácter', () => {
      expect(maskEmail('a@gmail.com')).toBe('a@gmail.com');
    });

    it('lanza un Error si el email no contiene el carácter @', () => {
      expect(() => maskEmail('sergiogmail.com')).toThrow(Error);
      expect(() => maskEmail('hola')).toThrow(Error);
    });
  });

  describe('reverseWords()', () => {
    it('invierte el orden de las palabras de una oración normal', () => {
      expect(reverseWords('hola mundo node')).toBe('node mundo hola');
    });

    it('maneja correctamente múltiples espacios entre palabras', () => {
      expect(reverseWords('  hola    mundo   node  ')).toBe('node mundo hola');
    });

    it('devuelve una cadena vacía si el texto está vacío o contiene solo espacios', () => {
      expect(reverseWords('')).toBe('');
      expect(reverseWords('   ')).toBe('');
    });

    it('devuelve la misma palabra si la oración consta de una sola palabra', () => {
      expect(reverseWords('javascript')).toBe('javascript');
    });

    it('lanza TypeError si el argumento no es un string', () => {
      expect(() => reverseWords(12345)).toThrow(TypeError);
    });
  });

  describe('extractHashtags()', () => {
    it('devuelve un array con múltiples hashtags encontrados en el texto', () => {
      expect(extractHashtags('Me gusta #node y #testing')).toEqual(['#node', '#testing']);
    });

    it('devuelve un array vacío si el texto no contiene hashtags', () => {
      expect(extractHashtags('Esto es un texto normal sin etiquetas')).toEqual([]);
    });

    it('no detecta un # solo (sin letras o números después) como hashtag válido', () => {
      expect(extractHashtags('Este # no debería contar como hashtag')).toEqual([]);
      expect(extractHashtags('Termina en un #')).toEqual([]);
    });

    it('lanza TypeError si el argumento no es un string', () => {
      expect(() => extractHashtags(null)).toThrow(TypeError);
    });
  });

});