// Extract the inner HTML of #seo-prerender. Nested <div>s (app shell, footer
// grid, contact cards) mean a non-greedy /<\/div>\s*<\/div>/ match truncates
// the body, so walk div depth instead.
export function extractPrerender(html = '') {
  const token = '<div id="seo-prerender">';
  const start = html.indexOf(token);
  if (start < 0) return '';
  let i = start + token.length;
  let depth = 1;
  while (i < html.length && depth > 0) {
    const open = html.indexOf('<div', i);
    const close = html.indexOf('</div>', i);
    if (close < 0) return html.slice(start + token.length);
    if (open >= 0 && open < close) {
      depth += 1;
      i = open + 4;
    } else {
      depth -= 1;
      if (depth === 0) return html.slice(start + token.length, close);
      i = close + 6;
    }
  }
  return html.slice(start + token.length);
}
