/** Adds the \( \) maths marks to typed text. `original` is the text before editing. */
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
