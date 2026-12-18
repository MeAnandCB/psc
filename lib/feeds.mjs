// Parsers for the two live sources: The Hindu RSS feeds and keralapsc.gov.in gazette pages.

export const NEWS_FEEDS = {
  kerala: 'https://www.thehindu.com/news/national/kerala/feeder/default.rss',
  india: 'https://www.thehindu.com/news/national/feeder/default.rss',
  world: 'https://www.thehindu.com/news/international/feeder/default.rss',
  sport: 'https://www.thehindu.com/sport/feeder/default.rss',
  science: 'https://www.thehindu.com/sci-tech/science/feeder/default.rss',
};

// Malayalam headlines from News18 Kerala. Its closest match for "science" is its technology feed.
const NEWS18 = 'https://malayalam.news18.com/commonfeeds/v1/mal/rss/';
export const NEWS_FEEDS_ML = {
  kerala: `${NEWS18}kerala.xml`,
  india: `${NEWS18}india.xml`,
  world: `${NEWS18}world.xml`,
  sport: `${NEWS18}sports.xml`,
  science: `${NEWS18}tech.xml`,
};

export const PSC_BASE = 'https://www.keralapsc.gov.in';

const UNIFORMED =
  /police|constable|civil excise|excise (officer|inspector)|fire (and|&) rescue|fireman|beat forest|forest (officer|driver|watcher|range)|range forest|prison officer|jail|warder|motor vehicles? inspector/i;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export function decodeText(value = '') {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
      if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? match;
      const hex = code[1] === 'x' || code[1] === 'X';
      const point = parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
      return Number.isFinite(point) && point <= 0x10ffff ? String.fromCodePoint(point) : match;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

export function safeUrl(value) {
  try {
    const url = new URL(value, PSC_BASE);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

export function parseRss(xml, limit = 30) {
  const items = [];
  for (const [, block] of xml.matchAll(/<item[\s>]([\s\S]*?)<\/item>|<item>([\s\S]*?)<\/item>/g).map(m => [m[0], m[1] ?? m[2]])) {
    const field = name => decodeText(block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '');
    const title = field('title');
    const link = safeUrl(field('link'));
    if (!title || !link) continue;
    items.push({ title, link, summary: field('description'), date: field('pubDate') });
    if (items.length >= limit) break;
  }
  return items;
}

const isoDate = dmy => {
  const m = dmy?.match(/(\d{2})-(\d{2})-(\d{4})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
};

export function parseGazetteIndex(html) {
  const pages = new Map();
  for (const row of html.split(/<tr[\s>]/)) {
    const link = row.match(/href="(\/extra-ordinary-gazette-date-(\d{8}))"/);
    if (!link || pages.has(link[1])) continue;
    const lastDate = isoDate(row.match(/<time[^>]*>\s*(\d{2}-\d{2}-\d{4})/)?.[1]);
    const d = link[2];
    pages.set(link[1], { path: link[1], gazette: `${d.slice(4)}-${d.slice(2, 4)}-${d.slice(0, 2)}`, lastDate });
  }
  return [...pages.values()];
}

export function parseGazettePage(html, page = {}) {
  const lastDate = page.lastDate || isoDate(html.match(/Last date[\s\S]{0,300}?(\d{2}-\d{2}-\d{4})/i)?.[1]);
  const posts = [];
  for (const m of html.matchAll(/<a\s+href="([^"]+\.pdf)"[^>]*>([^<]*?\(\s*Cat\.?\s*No[^<]*)<\/a>/gi)) {
    const text = decodeText(m[2]);
    const cat = text.match(/Cat\.?\s*No\.?\s*:?\s*([0-9][0-9&,\s-]*\/\s*\d{4})/i)?.[1].replace(/\s+/g, '');
    if (!cat) continue;
    const title = text.replace(/\(\s*Cat\.?\s*No[^)]*\)\s*$/i, '').trim();
    posts.push({ cat, title, url: safeUrl(m[1]), gazette: page.gazette ?? '', lastDate, uniformed: UNIFORMED.test(title) });
  }
  return posts;
}

/** Posts from every gazette whose application window is still open on `today` (YYYY-MM-DD). */
export async function collectNotifications(fetchText, today, maxPages = 8) {
  const index = parseGazetteIndex(await fetchText(`${PSC_BASE}/notifications`));
  if (!index.length) throw new Error('No gazette links found on the PSC notifications page');
  const open = index.filter(p => !p.lastDate || p.lastDate >= today).slice(0, maxPages);
  const results = await Promise.allSettled(
    open.map(async page => parseGazettePage(await fetchText(PSC_BASE + page.path), page)),
  );
  const posts = results.flatMap(r => (r.status === 'fulfilled' ? r.value : []));
  const failed = results.filter(r => r.status === 'rejected').length;
  if (!posts.length) throw new Error('Could not read any post from the open PSC gazettes');
  return { posts, failed };
}
