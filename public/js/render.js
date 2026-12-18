// Escaping and the tiny lesson markup: ## heading, - list, | table |, > tip, **bold**.

export const esc = value =>
  String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const inline = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

export function renderMarkup(source) {
  const out = [];
  let list = [];
  let table = [];
  const flush = () => {
    if (list.length) out.push(`<ul>${list.map(li => `<li>${inline(li)}</li>`).join('')}</ul>`);
    if (table.length) {
      const [head, ...rows] = table;
      // Malayalam cells are marked so that a phone may wrap their long words; English words stay whole.
      const text = c => (/[\u0D00-\u0D7F]/.test(c) ? `<span class="wrap">${inline(c)}</span>` : inline(c));
      const cells = (row, tag) => row.map(c => `<${tag}>${text(c)}</${tag}>`).join('');
      out.push(`<div class="table-wrap"><table><thead><tr>${cells(head, 'th')}</tr></thead><tbody>${rows.map(r => `<tr>${cells(r, 'td')}</tr>`).join('')}</tbody></table></div>`);
    }
    list = [];
    table = [];
  };
  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('- ')) {
      if (table.length) flush();
      list.push(line.slice(2));
    } else if (line.startsWith('|')) {
      if (list.length) flush();
      table.push(line.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
    } else {
      flush();
      if (!line) continue;
      if (line.startsWith('## ')) out.push(`<h3>${inline(line.slice(3))}</h3>`);
      else if (line.startsWith('> ')) out.push(`<p class="tip">${inline(line.slice(2))}</p>`);
      else out.push(`<p>${inline(line)}</p>`);
    }
  }
  flush();
  return out.join('');
}
