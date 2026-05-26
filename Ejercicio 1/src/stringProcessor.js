
function maskEmail(email) {
  if (typeof email !== 'string' || !email.includes('@')) {
    throw new Error('El email provisto no es válido o no contiene un carácter "@".');
  }

  const [user, domain] = email.split('@');


  if (user.length <= 1) {
    return email;
  }

  const firstChar = user.charAt(0);
  const lastChar = user.charAt(user.length - 1);
  const maskLength = user.length - 2;
  const mask = '*'.repeat(maskLength);

  return `${firstChar}${mask}${lastChar}@${domain}`;
}


function reverseWords(sentence) {
  if (typeof sentence !== 'string') {
    throw new TypeError('Se esperaba un string.');
  }

  // Si está vacío o contiene solo espacios
  if (sentence.trim() === '') {
    return '';
  }


  return sentence.trim().split(/\s+/).reverse().join(' ');
}


function extractHashtags(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Se esperaba un string.');
  }

  const matches = text.match(/#\w+/g);

  return matches || [];
}

module.exports = { maskEmail, reverseWords, extractHashtags };