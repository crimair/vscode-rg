// Keep spaces inside character classes, groups and escaped spaces in the regex.
export function searchTerms(query: string): string[] {
  const terms: string[] = [];
  let term = '';
  let depth = 0;
  let inClass = false;
  for (let i = 0; i < query.length; i++) {
    const c = query[i];
    if (c === '\\' && i + 1 < query.length) {
      term += c + query[++i];
      continue;
    }
    if (inClass) {
      if (c === ']') { inClass = false; }
    } else if (c === '[') {
      inClass = true;
    } else if (c === '(') {
      depth++;
    } else if (c === ')' && depth) {
      depth--;
    } else if (c === ' ' && !depth) {
      if (term) { terms.push(term); }
      term = '';
      continue;
    }
    term += c;
  }
  if (term) { terms.push(term); }
  return terms;
}

export function patternArgs(query: string): string[] {
  const terms = searchTerms(query);
  if (terms.length < 2) { return ['--regexp', query.trim() ? terms[0] : query]; }
  const checks = terms.map(term => '(?=.*(?:' + term + '))').join('');
  return ['--pcre2', '--regexp', '^' + checks + '.*'];
}
