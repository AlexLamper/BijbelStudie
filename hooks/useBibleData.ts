'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { bookNameMap, normalizeBookName, BIBLE_BOOKS_ORDER, resolveBookInList, START_BOOK } from '../lib/book-mapping';
import { rememberReaderVersion } from '../lib/dailyVerseStore';
import { DEFAULT_BIBLE, DEFAULT_COMMENTARY, OWN_BIBLES, siteBibleChoices } from '../lib/i18n/content';

/* ─── Static data - never changes ───────────────────────────── */
const ALL_VERSIONS: { id: string; name: string; language: string }[] = [
  // Nederlands
  { id: 'statenvertaling',      name: 'Statenvertaling',          language: 'nl' },
  { id: 'nbg51',                name: 'NBG-vertaling 1951',       language: 'nl' },
  { id: 'hsv',                  name: 'Herziene Statenvertaling', language: 'nl' },
  { id: 'openvertaling',        name: 'OpenVertaling',            language: 'nl' },
  { id: 'heilige_schrift_1917', name: 'De Heilige Schrift 1917',  language: 'nl' },
  { id: 'canisiusbijbel',       name: 'Canisiusbijbel 1939',      language: 'nl' },
  // English
  { id: 'kjv',       name: 'King James Version',         language: 'en' },
  { id: 'asv',       name: 'American Standard Version',  language: 'en' },
  { id: 'net',       name: 'NET Bible',                  language: 'en' },
  { id: 'web',       name: 'World English Bible',        language: 'en' },
  { id: 'geneva',    name: 'Geneva Bible (1599)',        language: 'en' },
  { id: 'coverdale', name: 'Coverdale Bible (1535)',     language: 'en' },
];
const VERSIONS = siteBibleChoices(ALL_VERSIONS, (b) => b);

// Licensed translations (and the OpenVertaling, synced from the data repo) live in ./private, not /public/data, so their chapter
// lists come from the API instead of /data/bibles/{version}/{book}/chapters.json.
const API_CHAPTER_VERSIONS = new Set<string>(['nbg51', 'hsv', 'openvertaling', 'net', ...OWN_BIBLES.map((b) => b.id)]);

// Flat-file translations that store book names in English internally (need Dutch→English mapping)
const ENGLISH_INTERNAL_VERSIONS = new Set<string>();

/* ─── Module-level caches (survive component re-mounts) ─────── */
let _booksIndex: Record<string, string[]> | null = null;
let _booksIndexPromise: Promise<Record<string, string[]> | null> | null = null;
const _chaptersCache = new Map<string, number[]>();

function getBooksIndex(): Promise<Record<string, string[]> | null> {
  if (_booksIndex) return Promise.resolve(_booksIndex);
  if (!_booksIndexPromise) {
    // no-store ensures we always get the latest file, not a browser-cached stale copy
    _booksIndexPromise = fetch('/data/books-index.json', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data) _booksIndex = data; return data; })
      .catch(() => null);
  }
  return _booksIndexPromise;
}

/** Returns display-language book list for a version. */
function resolveBooksFromIndex(index: Record<string, string[]>, version: string): string[] {
  const key = version.replace('.json', '');
  // Our own Bibles in other languages are stored under the Dutch book names (scripts/i18n/voorbereid.mjs).
  const raw = index[key] ?? (OWN_BIBLES.some((b) => b.id === key) ? index['statenvertaling'] : undefined);
  if (!raw || raw.length === 0) return [];

  const books = [...raw];

  // Sort by canonical order
  books.sort((a, b) => {
    const ai = BIBLE_BOOKS_ORDER.indexOf(normalizeBookName(a));
    const bi = BIBLE_BOOKS_ORDER.indexOf(normalizeBookName(b));
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.localeCompare(b);
  });

  return books;
}

/**
 * Fetch chapters.json directly from the static /public/data/ tree.
 * For HSV the display name is Dutch but the folder uses English - translate back.
 */
async function fetchChaptersDirect(version: string, bookName: string): Promise<number[]> {
  const cacheKey = `${version}/${bookName}`;
  const cached = _chaptersCache.get(cacheKey);
  if (cached) return cached;

  try {
    let sorted: number[] = [];

    if (API_CHAPTER_VERSIONS.has(version)) {
      // basisbijbel stores books with English names internally; translate Dutch display name back.
      // Other flat-file translations (heilige_schrift_1917, canisiusbijbel) use Dutch names natively.
      const bookParam = ENGLISH_INTERNAL_VERSIONS.has(version)
        ? (bookNameMap[bookName] || bookName)
        : bookName;
      const res = await fetch(`/api/bible/chapters?version=${version}&book=${encodeURIComponent(bookParam)}`);
      if (res.ok) {
        const data: number[] = await res.json();
        sorted = Array.isArray(data) ? [...data].map(Number).sort((a, b) => a - b) : [];
      }
    } else {
      const url = `/data/bibles/${version}/${encodeURIComponent(bookName)}/chapters.json`;
      const res = await fetch(url, { cache: 'force-cache' });
      if (res.ok) {
        const data: number[] = await res.json();
        sorted = Array.isArray(data) ? [...data].map(Number).sort((a, b) => a - b) : [];
      }
    }

    if (sorted.length > 0) _chaptersCache.set(cacheKey, sorted);
    return sorted;
  } catch {
    return [];
  }
}

/* ─── Types ──────────────────────────────────────────────────── */
interface UseBibleDataOptions {
  initialBook?: string;
  initialChapter?: number;
  initialVersion?: string;
}

interface UseBibleDataReturn {
  versions: { id: string; name: string; language: string }[];
  books: string[];
  chapters: number[];
  selectedVersion: string | null;
  selectedBook: string;
  selectedChapter: number;
  selectedCommentary: string;
  maxChapter: number;
  loadingVersions: boolean;
  loadingBooks: boolean;
  loadingChapters: boolean;
  handleVersionChange: (version: string) => void;
  handleBookChange: (book: string) => void;
  handleChapterChange: (chapter: number) => void;
  handleCommentaryChange: (commentary: string) => void;
  handlePreviousChapter: () => void;
  handleNextChapter: () => void;
}

/* ─── Hook ───────────────────────────────────────────────────── */
export function useBibleData(lng: string, options: UseBibleDataOptions = {}): UseBibleDataReturn {
  const { initialBook, initialChapter, initialVersion } = options;

  // Versions are static - set immediately, no loading state needed
  const [books, setBooks]               = useState<string[]>([]);
  const [chapters, setChapters]         = useState<number[]>([]);
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [selectedCommentary, setSelectedCommentary] = useState<string>(() => {
    try {
      const stored = localStorage.getItem('bijbelstudie_commentary');
      if (stored) return stored;
    } catch { /* noop */ }
    return DEFAULT_COMMENTARY;
  });
  const [maxChapter, setMaxChapter]     = useState<number>(1);
  const [loadingBooks, setLoadingBooks] = useState(true);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const [lastReadLoaded, setLastReadLoaded] = useState(false);

  const lastBookIndexRef = useRef<number>(-1);
  const lastChapterRef   = useRef<number>(-1);

  // ── 1. Single fast startup: launch everything in parallel ──────
  useEffect(() => {
    let cancelled = false;

    async function init() {
      // A deep link (?book=&chapter=[&version=]) names a passage. The book may
      // be spelled any way (Dutch with or without diacritics, English, a slug,
      // an OSIS code) and is resolved against the chosen translation's own
      // folder names. `chapter` defaults to 1 and `version` is optional: links
      // from BijbelQuiz used to carry only book + chapter, and requiring all
      // three silently opened the last-read chapter or the start chapter instead.
      const linkChapter =
        initialChapter && Number.isFinite(initialChapter) && initialChapter > 0
          ? Math.floor(initialChapter)
          : 1;
      const linkVersion =
        initialVersion && VERSIONS.some(v => v.id === initialVersion) ? initialVersion : null;

      // Case A: URL names both passage and version - skip last-read/preferences
      if (initialBook && linkVersion) {
        const index = await getBooksIndex();
        if (cancelled) return;
        const bookList = index ? resolveBooksFromIndex(index, linkVersion) : [];
        const book = resolveBookInList(initialBook, bookList);
        if (book) {
          setSelectedVersion(linkVersion);
          setSelectedBook(book);
          setSelectedChapter(linkChapter);
          setLastReadLoaded(true);
          setBooks(bookList);
          const chaps = await fetchChaptersDirect(linkVersion, book);
          if (cancelled) return;
          applyChapters(chaps, linkChapter);
          setLoadingBooks(false);
          return;
        }
      }

      // Case B: Fetch last-read, preferences, and books-index in parallel
      const [lastReadData, prefData, index] = await Promise.all([
        fetch('/api/user/last-read').then(r => r.ok ? r.json() : null).catch(() => null),
        fetch('/api/user/preferences').then(r => r.ok ? r.json() : null).catch(() => null),
        getBooksIndex(),
      ]);

      if (cancelled) return;

      let version: string = DEFAULT_BIBLE;
      let restoredBook = '';
      let restoredChapter = 1;
      let restoredCommentary = '';

      // Priority 1: last-read (only if version is still available)
      const lr = lastReadData?.lastReadChapter ?? lastReadData; // handle both shapes
      if (
        lr?.version && lr?.book && lr?.chapter &&
        lr.book.toLowerCase() !== 'verses' &&
        VERSIONS.some(v => v.id === lr.version)
      ) {
        version          = lr.version;
        restoredBook     = lr.book;
        restoredChapter  = lr.chapter;
        restoredCommentary = lr.commentary || '';
      }
      // Priority 2: preferences (only if no last-read)
      else if (prefData?.preferences?.translation) {
        const pref = prefData.preferences.translation.toLowerCase();
        const match = VERSIONS.find(v =>
          v.name.toLowerCase() === pref ||
          v.id === pref ||
          v.name.toLowerCase().includes(pref)
        );
        if (match) version = match.id;
      }

      // Commentary: prefer last-read commentary, then preference, then existing local value.
      if (!restoredCommentary && prefData?.preferences?.commentary) {
        restoredCommentary = prefData.preferences.commentary;
      }

      setSelectedVersion(version);
      if (restoredCommentary) {
        setSelectedCommentary(restoredCommentary);
        try { localStorage.setItem('bijbelstudie_commentary', restoredCommentary); } catch { /* noop */ }
      }

      // Resolve books from cached index (no extra fetch)
      const bookList = index ? resolveBooksFromIndex(index, version) : [];
      setBooks(bookList);
      setLoadingBooks(false);

      // Determine book to open: a deep-linked passage wins over last-read, in
      // whichever translation the reader already uses. Both are RESOLVED rather
      // than compared - a last-read row written by the app, or by this reader
      // in another translation, may spell the book differently than this list.
      let book = resolveBookInList(restoredBook, bookList) ?? '';
      const linkedBook = initialBook ? resolveBookInList(initialBook, bookList) : null;
      if (linkedBook) {
        book = linkedBook;
        restoredChapter = linkChapter;
      } else if (!book) {
        // Never read anything yet: start at START_BOOK 1, in this list's spelling.
        book = resolveBookInList(START_BOOK, bookList) ?? bookList[0] ?? '';
        restoredChapter = 1;
      }

      // Chapter with the book, so the reader does not load chapter 1 first.
      setSelectedChapter(restoredChapter);
      setSelectedBook(book);
      setLastReadLoaded(true);

      if (!book) return;

      // Fetch chapters for the resolved book
      const chaps = await fetchChaptersDirect(version, book);
      if (cancelled) return;
      applyChapters(chaps, restoredChapter);
    }

    function applyChapters(chaps: number[], preferred: number) {
      if (chaps.length === 0) {
        setChapters([]);
        setMaxChapter(1);
        setSelectedChapter(1);
        return;
      }
      setChapters(chaps);
      setMaxChapter(chaps[chaps.length - 1]);
      setSelectedChapter(chaps.includes(preferred) ? preferred : chaps[0]);
    }

    init();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lng]);

  // ── 2. Re-fetch books when version changes (user interaction) ──
  useEffect(() => {
    if (!selectedVersion || !lastReadLoaded) return;

    let cancelled = false;

    async function loadBooks() {
      setLoadingBooks(true);
      const index = await getBooksIndex();
      if (cancelled) return;

      const bookList = index ? resolveBooksFromIndex(index, selectedVersion!) : [];
      setBooks(bookList);
      setLoadingBooks(false);

      // Try to keep the same book position
      const prevIdx = lastBookIndexRef.current;
      lastBookIndexRef.current = -1;

      // Switching translation keeps the BOOK, not the position in the list.
      // Every list is the same 66 books in the same order, so the index was a
      // decent guess - but it is only a guess, and it was wrong for every
      // translation that carries the deuterocanonical books as well.
      let nextBook = resolveBookInList(selectedBook, bookList) ?? '';
      if (!nextBook) {
        nextBook = prevIdx >= 0 && prevIdx < bookList.length
          ? bookList[prevIdx]
          : (resolveBookInList(START_BOOK, bookList) ?? bookList[0] ?? '');
      }

      if (nextBook !== selectedBook) setSelectedBook(nextBook);
    }

    loadBooks();
    return () => { cancelled = true; };
    // We intentionally exclude selectedBook from deps to avoid loops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVersion]);

  // ── 3. Re-fetch chapters when book or version changes ──────────
  useEffect(() => {
    if (!selectedBook || !selectedVersion) return;

    let cancelled = false;

    async function loadChapters() {
      setLoadingChapters(true);
      const chaps = await fetchChaptersDirect(selectedVersion!, selectedBook);
      if (cancelled) return;

      if (chaps.length === 0) {
        setChapters([]);
        setMaxChapter(1);
        setSelectedChapter(1);
        setLoadingChapters(false);
        return;
      }

      setChapters(chaps);
      setMaxChapter(chaps[chaps.length - 1]);

      setSelectedChapter(prev => {
        const stored = lastChapterRef.current;
        lastChapterRef.current = -1;
        if (stored !== -1 && chaps.includes(stored)) return stored;
        return chaps.includes(prev) ? prev : chaps[0];
      });

      setLoadingChapters(false);
    }

    loadChapters();
    return () => { cancelled = true; };
  }, [selectedBook, selectedVersion]);

  // ── 4. Persist last-read + log reading session (debounced) ───
  useEffect(() => {
    if (!selectedBook || !selectedChapter || !selectedVersion || !lastReadLoaded) return;

    const id = setTimeout(() => {
      fetch('/api/user/last-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          book: selectedBook,
          chapter: selectedChapter,
          version: selectedVersion,
          commentary: selectedCommentary,
        }),
      }).catch(() => {});
      fetch('/api/user/log-reading', { method: 'POST' }).catch(() => {});
      fetch('/api/streak', { method: 'POST' }).catch(() => {});
    }, 1500);

    return () => clearTimeout(id);
  }, [selectedBook, selectedChapter, selectedVersion, selectedCommentary, lastReadLoaded]);

  /* ── Handlers ─────────────────────────────────────────────── */
  const handleVersionChange = useCallback((version: string) => {
    if (books.length > 0 && selectedBook) {
      lastBookIndexRef.current = books.indexOf(selectedBook);
      lastChapterRef.current   = selectedChapter;
    }
    setSelectedBook('');
    setSelectedVersion(version);
    // Immediately, unlike last-read (debounced 1.5 s and dropped on unmount):
    // the dashboard's verse of the day follows this choice on the way back.
    rememberReaderVersion(version);
  }, [books, selectedBook, selectedChapter]);

  const handleBookChange = useCallback((book: string) => {
    setSelectedBook(book);
    setSelectedChapter(1);
  }, []);

  const handleChapterChange = useCallback((chapter: number) => {
    setSelectedChapter(chapter);
  }, []);

  const handleCommentaryChange = useCallback((commentary: string) => {
    setSelectedCommentary(commentary);
    try { localStorage.setItem('bijbelstudie_commentary', commentary); } catch { /* noop */ }
  }, []);

  const handlePreviousChapter = useCallback(() => {
    setSelectedChapter(prev => {
      const idx = chapters.indexOf(prev);
      return idx > 0 ? chapters[idx - 1] : prev;
    });
  }, [chapters]);

  const handleNextChapter = useCallback(() => {
    setSelectedChapter(prev => {
      const idx = chapters.indexOf(prev);
      return idx !== -1 && idx < chapters.length - 1 ? chapters[idx + 1] : prev;
    });
  }, [chapters]);

  return {
    versions: VERSIONS,
    books,
    chapters,
    selectedVersion,
    selectedBook,
    selectedChapter,
    selectedCommentary,
    maxChapter,
    loadingVersions: false, // versions are hardcoded - always available
    loadingBooks,
    loadingChapters,
    handleVersionChange,
    handleBookChange,
    handleChapterChange,
    handleCommentaryChange,
    handlePreviousChapter,
    handleNextChapter,
  };
}
