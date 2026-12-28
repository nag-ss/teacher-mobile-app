/** Shows stored text without the \( \) maths marks, so it can be edited. */
export const mathjaxToPlain = (text: string) => {
  const plain = text.replace(/\\[()]/g, '');
  // Text with maths commands like \frac only works with its marks.
  return plain.includes('\\') ? text : plain;
};

/** Adds the maths marks back to typed text. `original` is the text before editing. */
export const plainToMathjax = (text: string, original = '') => {
  const t = text.trim();
  if (!t || /\\\(/.test(t)) return t;
  // An answer that was all maths stays maths, unless words were typed.
  if (/^\\\((?:(?!\\\)).)+\\\)$/.test(original) && !/[A-Za-z]{3,}/.test(t)) {
    return `\\(${t}\\)`;
  }
  return t.replace(
    /(?<!\\)(?<![A-Za-z0-9])([A-Za-z0-9(][A-Za-z0-9()]*\^(?:\{[^}]+\}|[A-Za-z0-9]+)(?:\s*[+\-*/=]\s*[A-Za-z0-9()]+(?:\^(?:\{[^}]+\}|[A-Za-z0-9]+))?)*)/g,
    '\\($1\\)',
  );
};
