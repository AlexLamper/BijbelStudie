// Port of the app's path_art/art_for.dart: which drawing belongs to which passage.
// Names are the keys of ART in index.ts.

import { CANONICAL_NL, canonicalBookName } from '../../../lib/book-mapping';
import { LOCAL_BOOK_SPELLINGS } from '../../../lib/i18n/books';

/** Scenes for one passage, best first; the first `specific` are about this very chapter. */
export type ArtChoice = { names: string[]; specific: number };

const REFERENCE = /^((?:[1-3]\.? )?[^\d]+?) (\d+)(?:[:.,].*)?$/;

/** Reads "Les 2 van 16 - Markus 2 - 12 min", the subtitle of a lesson node. */
export function artForSubtitle(subtitle: string): ArtChoice {
  for (const piece of subtitle.split(' - ')) {
    const m = REFERENCE.exec(piece.trim());
    if (!m || piece.startsWith('Les ')) continue;
    const choice = artForChapter(m[1], Number(m[2]));
    if (choice) return choice;
  }
  return { names: ['prophet', 'lamp', 'prayer', 'wisdom'], specific: 0 };
}

/** Null for a book this app does not know. */
export function artForChapter(book: string, chapter: number): ArtChoice | null {
  const key = plain(dutchName(book));
  const pool = POOLS[key];
  if (!pool) return null;
  const names: string[] = [];
  for (const [from, to, scene] of CHAPTERS[key] ?? []) {
    if (chapter >= from && chapter <= to && !names.includes(scene)) names.push(scene);
  }
  const specific = names.length;
  // Start the pool at another place per chapter, for variety.
  for (let i = 0; i < pool.length; i++) {
    const scene = pool[(i + chapter) % pool.length];
    if (!names.includes(scene)) names.push(scene);
  }
  return { names, specific };
}

/** In another language the subtitle of a lesson names the book in that language. Never in Dutch. */
function dutchName(book: string): string {
  if (!LOCAL_BOOK_SPELLINGS.some(([name]) => name === book)) return book;
  return CANONICAL_NL[canonicalBookName(book) ?? ''] ?? book;
}

function plain(s: string): string {
  return (
    s
      .toLowerCase()
      .replace(/[ëé]/g, 'e')
      .replace(/ï/g, 'i')
      .replace(/ü/g, 'u')
      // The server's spelling of three letters.
      .replace(/corinthiers/g, 'korinthe')
      .replace(/colossenzen/g, 'kolossenzen')
      .trim()
  );
}

const LAW = ['tablets', 'tent', 'temple', 'shepherd'];
const ROYAL = ['king', 'temple', 'prophet', 'trumpet'];
const PROPHETS = ['prophet', 'king', 'vine', 'lamp', 'shepherd'];
const GOSPEL = [
  'boat',
  'lamp',
  'sower',
  'fisherman',
  'jug',
  'bread',
  'shepherd',
];
const LETTERS = ['letter', 'house', 'prayer', 'lamp', 'vine', 'runner'];

const POOLS: Record<string, string[]> = {
  'genesis': ['tent', 'shepherd', 'jug'],
  'exodus': ['tent', 'tablets', 'shepherd'],
  'leviticus': LAW,
  'numeri': LAW,
  'deuteronomium': LAW,
  'jozua': ['trumpet', 'tent', 'tablets'],
  'richteren': ['trumpet', 'tent', 'jug', 'vine'],
  'ruth': ['jug', 'bread', 'house'],
  '1 samuel': ['shepherd', 'king', 'prophet', 'lamp'],
  '2 samuel': ['king', 'harp', 'trumpet', 'prophet'],
  '1 koningen': ROYAL,
  '2 koningen': ROYAL,
  '1 kronieken': ['king', 'harp', 'temple', 'trumpet'],
  '2 kronieken': ROYAL,
  'ezra': ['temple', 'prophet', 'prayer'],
  'nehemia': ['city', 'prayer', 'prophet', 'trumpet'],
  'esther': ['king', 'prayer', 'house'],
  'job': ['prayer', 'wisdom', 'tent', 'camel'],
  'psalmen': [
    'harp',
    'prayer',
    'shepherd',
    'lamp',
    'tree',
    'temple',
    'creation',
  ],
  'spreuken': ['wisdom', 'lamp', 'house', 'vine'],
  'prediker': ['wisdom', 'king', 'creation', 'vine'],
  'hooglied': ['vine', 'jug', 'tree'],
  'jesaja': PROPHETS,
  'jeremia': PROPHETS,
  'klaagliederen': ['prayer', 'city', 'prophet'],
  'ezechiel': PROPHETS,
  'daniel': ['king', 'prophet', 'prayer'],
  'hosea': PROPHETS,
  'joel': PROPHETS,
  'amos': PROPHETS,
  'obadja': PROPHETS,
  'jona': ['whale', 'ship', 'city', 'prayer'],
  'micha': PROPHETS,
  'nahum': PROPHETS,
  'habakuk': PROPHETS,
  'zefanja': PROPHETS,
  'haggai': ['temple', 'prophet', 'vine'],
  'zacharia': PROPHETS,
  'maleachi': PROPHETS,
  'mattheus': GOSPEL,
  'markus': GOSPEL,
  'lukas': GOSPEL,
  'johannes': GOSPEL,
  'handelingen': ['house', 'ship', 'letter', 'prayer', 'lamp'],
  'romeinen': LETTERS,
  '1 korinthe': LETTERS,
  '2 korinthe': LETTERS,
  'galaten': LETTERS,
  'efeziers': LETTERS,
  'filippenzen': LETTERS,
  'kolossenzen': LETTERS,
  '1 thessalonicenzen': LETTERS,
  '2 thessalonicenzen': LETTERS,
  '1 timotheus': LETTERS,
  '2 timotheus': LETTERS,
  'titus': LETTERS,
  'filemon': LETTERS,
  'hebreeen': ['letter', 'temple', 'prayer', 'tablets', 'runner'],
  'jakobus': LETTERS,
  '1 petrus': LETTERS,
  '2 petrus': LETTERS,
  '1 johannes': LETTERS,
  '2 johannes': LETTERS,
  '3 johannes': LETTERS,
  'judas': LETTERS,
  'openbaring': ['city', 'prophet', 'trumpet', 'lamp', 'prayer'],
};

/// (from chapter, up to and including, scene).
const CHAPTERS: Record<string, [number, number, string][]> = {
  'genesis': [
    [1, 1, 'creation'],
    [2, 3, 'tree'],
    [6, 9, 'ark'],
    [12, 18, 'tent'],
    [21, 22, 'tent'],
    [24, 24, 'jug'],
    [29, 29, 'jug'],
    [30, 31, 'shepherd'],
    [37, 37, 'coat'],
    [39, 45, 'coat'],
    [41, 41, 'king'],
    [49, 49, 'lion'],
  ],
  'exodus': [
    [1, 2, 'basket'],
    [3, 4, 'bush'],
    [5, 12, 'king'],
    [13, 15, 'sea'],
    [16, 16, 'bread'],
    [17, 17, 'jug'],
    [19, 24, 'tablets'],
    [25, 31, 'temple'],
    [32, 34, 'tablets'],
    [35, 40, 'temple'],
  ],
  'leviticus': [[1, 10, 'temple'], [16, 16, 'temple'], [23, 23, 'trumpet']],
  'numeri': [
    [10, 10, 'trumpet'],
    [11, 11, 'bread'],
    [13, 14, 'vine'],
    [20, 20, 'jug'],
  ],
  'deuteronomium': [[4, 6, 'tablets'], [8, 8, 'bread'], [10, 10, 'tablets']],
  'jozua': [[1, 1, 'tablets'], [3, 4, 'sea'], [6, 6, 'trumpet']],
  'richteren': [[6, 8, 'trumpet'], [9, 9, 'tree'], [14, 14, 'lion']],
  'ruth': [[2, 3, 'jug'], [4, 4, 'house']],
  '1 samuel': [
    [1, 2, 'prayer'],
    [3, 3, 'lamp'],
    [8, 10, 'king'],
    [16, 16, 'harp'],
    [17, 17, 'shepherd'],
    [18, 19, 'harp'],
  ],
  '2 samuel': [
    [5, 5, 'king'],
    [6, 6, 'harp'],
    [7, 7, 'king'],
    [22, 22, 'harp'],
  ],
  '1 koningen': [
    [1, 4, 'king'],
    [5, 8, 'temple'],
    [10, 10, 'camel'],
    [17, 17, 'bread'],
    [18, 18, 'prayer'],
  ],
  '2 koningen': [[4, 4, 'jug'], [22, 23, 'prophet']],
  '1 kronieken': [[15, 16, 'harp'], [22, 22, 'temple'], [25, 25, 'harp']],
  '2 kronieken': [[2, 7, 'temple'], [9, 9, 'camel'], [20, 20, 'trumpet']],
  'ezra': [[3, 6, 'temple']],
  'nehemia': [[1, 1, 'prayer'], [2, 7, 'city'], [8, 8, 'prophet']],
  'job': [[38, 39, 'creation'], [40, 41, 'whale']],
  'psalmen': [
    [1, 1, 'tree'],
    [8, 8, 'creation'],
    [18, 18, 'harp'],
    [19, 19, 'creation'],
    [22, 22, 'prayer'],
    [23, 23, 'shepherd'],
    [24, 24, 'king'],
    [27, 27, 'lamp'],
    [33, 33, 'harp'],
    [46, 46, 'city'],
    [47, 47, 'trumpet'],
    [48, 48, 'city'],
    [51, 51, 'prayer'],
    [72, 72, 'king'],
    [78, 78, 'sea'],
    [80, 80, 'vine'],
    [84, 84, 'temple'],
    [95, 95, 'shepherd'],
    [98, 98, 'trumpet'],
    [100, 100, 'shepherd'],
    [104, 104, 'creation'],
    [106, 106, 'sea'],
    [107, 107, 'ship'],
    [114, 114, 'sea'],
    [119, 119, 'lamp'],
    [122, 122, 'city'],
    [128, 128, 'vine'],
    [148, 148, 'creation'],
    [149, 150, 'harp'],
  ],
  'spreuken': [
    [1, 4, 'wisdom'],
    [6, 6, 'lamp'],
    [8, 9, 'wisdom'],
    [31, 31, 'house'],
  ],
  'prediker': [
    [1, 1, 'creation'],
    [2, 2, 'king'],
    [3, 3, 'creation'],
    [12, 12, 'wisdom'],
  ],
  'jesaja': [
    [5, 5, 'vine'],
    [6, 6, 'temple'],
    [9, 9, 'lamp'],
    [11, 11, 'lion'],
    [35, 35, 'creation'],
    [40, 40, 'shepherd'],
    [55, 55, 'bread'],
    [60, 60, 'city'],
    [65, 65, 'city'],
  ],
  'jeremia': [
    [17, 17, 'tree'],
    [18, 19, 'jug'],
    [23, 23, 'shepherd'],
    [36, 36, 'prophet'],
  ],
  'ezechiel': [
    [2, 3, 'prophet'],
    [34, 34, 'shepherd'],
    [40, 46, 'temple'],
    [47, 47, 'tree'],
    [48, 48, 'city'],
  ],
  'daniel': [
    [2, 2, 'king'],
    [3, 3, 'king'],
    [4, 4, 'tree'],
    [5, 5, 'king'],
    [6, 6, 'lion'],
    [9, 9, 'prayer'],
  ],
  'hosea': [[10, 10, 'vine'], [14, 14, 'tree']],
  'joel': [[2, 2, 'trumpet']],
  'amos': [[1, 1, 'shepherd'], [3, 3, 'lion']],
  'jona': [[1, 1, 'ship'], [2, 2, 'whale'], [3, 3, 'city'], [4, 4, 'vine']],
  'micha': [[4, 4, 'vine'], [5, 5, 'shepherd']],
  'habakuk': [[3, 3, 'prayer']],
  'zacharia': [[4, 4, 'lamp'], [9, 9, 'king'], [11, 11, 'shepherd']],
  'mattheus': [
    [1, 1, 'manger'],
    [2, 2, 'camel'],
    [3, 3, 'baptist'],
    [4, 4, 'fisherman'],
    [5, 5, 'lamp'],
    [6, 6, 'prayer'],
    [7, 7, 'house'],
    [8, 8, 'boat'],
    [9, 9, 'mat'],
    [11, 11, 'baptist'],
    [13, 13, 'sower'],
    [14, 14, 'boat'],
    [14, 15, 'bread'],
    [17, 17, 'fisherman'],
    [18, 18, 'shepherd'],
    [20, 21, 'vine'],
    [25, 25, 'lamp'],
    [26, 26, 'bread'],
    [27, 27, 'cross'],
    [28, 28, 'tomb'],
  ],
  'markus': [
    [1, 1, 'baptist'],
    [1, 1, 'fisherman'],
    [2, 2, 'mat'],
    [3, 3, 'boat'],
    [4, 4, 'sower'],
    [4, 4, 'boat'],
    [5, 5, 'boat'],
    [6, 6, 'bread'],
    [8, 8, 'bread'],
    [9, 9, 'prayer'],
    [12, 12, 'vine'],
    [13, 13, 'lamp'],
    [14, 14, 'bread'],
    [15, 15, 'cross'],
    [16, 16, 'tomb'],
  ],
  'lukas': [
    [1, 1, 'prayer'],
    [2, 2, 'manger'],
    [3, 3, 'baptist'],
    [4, 4, 'prophet'],
    [5, 5, 'fisherman'],
    [5, 5, 'mat'],
    [8, 8, 'sower'],
    [9, 9, 'bread'],
    [10, 10, 'house'],
    [11, 11, 'prayer'],
    [12, 12, 'lamp'],
    [13, 13, 'tree'],
    [15, 15, 'shepherd'],
    [18, 18, 'prayer'],
    [19, 19, 'tree'],
    [20, 20, 'vine'],
    [22, 22, 'bread'],
    [23, 23, 'cross'],
    [24, 24, 'tomb'],
  ],
  'johannes': [
    [1, 1, 'baptist'],
    [2, 2, 'jug'],
    [3, 3, 'lamp'],
    [4, 4, 'jug'],
    [5, 5, 'mat'],
    [6, 6, 'bread'],
    [8, 8, 'lamp'],
    [10, 10, 'shepherd'],
    [13, 14, 'house'],
    [15, 15, 'vine'],
    [17, 17, 'prayer'],
    [19, 19, 'cross'],
    [20, 20, 'tomb'],
    [21, 21, 'fisherman'],
  ],
  'handelingen': [
    [2, 2, 'flames'],
    [4, 4, 'house'],
    [8, 8, 'prophet'],
    [10, 10, 'prayer'],
    [12, 12, 'prayer'],
    [13, 13, 'ship'],
    [16, 16, 'house'],
    [18, 18, 'tent'],
    [20, 20, 'ship'],
    [26, 26, 'king'],
    [27, 28, 'ship'],
  ],
  'romeinen': [
    [4, 4, 'tent'],
    [8, 8, 'prayer'],
    [11, 11, 'tree'],
    [16, 16, 'house'],
  ],
  '1 korinthe': [
    [3, 3, 'temple'],
    [9, 9, 'runner'],
    [11, 11, 'bread'],
    [15, 15, 'tomb'],
  ],
  '2 korinthe': [[4, 4, 'jug'], [9, 9, 'sower']],
  'galaten': [[3, 3, 'tent'], [5, 5, 'vine'], [6, 6, 'sower']],
  'efeziers': [[2, 2, 'temple'], [5, 5, 'lamp'], [6, 6, 'armour']],
  'filippenzen': [[3, 3, 'runner'], [4, 4, 'prayer']],
  'kolossenzen': [[1, 1, 'creation'], [3, 3, 'house']],
  '1 thessalonicenzen': [[4, 4, 'trumpet'], [5, 5, 'armour']],
  '1 timotheus': [[2, 2, 'prayer'], [6, 6, 'runner']],
  '2 timotheus': [[2, 2, 'armour'], [3, 3, 'wisdom'], [4, 4, 'runner']],
  'hebreeen': [
    [3, 3, 'tent'],
    [8, 10, 'temple'],
    [11, 11, 'ark'],
    [12, 12, 'runner'],
    [13, 13, 'house'],
  ],
  'jakobus': [[1, 1, 'wisdom'], [3, 3, 'ship'], [5, 5, 'sower']],
  '1 petrus': [[2, 2, 'temple'], [5, 5, 'shepherd']],
  '2 petrus': [[1, 1, 'lamp'], [2, 2, 'ark']],
  '1 johannes': [[1, 1, 'lamp']],
  'openbaring': [
    [1, 3, 'lamp'],
    [4, 5, 'king'],
    [6, 6, 'prophet'],
    [7, 7, 'prayer'],
    [8, 9, 'trumpet'],
    [10, 10, 'prophet'],
    [11, 11, 'trumpet'],
    [14, 14, 'harp'],
    [15, 15, 'harp'],
    [21, 22, 'city'],
  ],
};
