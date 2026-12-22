import React from 'react';
import { ChevronDown } from 'lucide-react';
import VersionPicker from './VersionPicker';
import { normalizeBookName, BIBLE_BOOKS_ORDER } from '../../lib/book-mapping';

type Props = {
  versions: { id: string; name: string; language?: string }[];
  books: string[];
  chapters: number[];
  selectedVersion: string | null;
  selectedBook: string;
  selectedChapter: number;
  onVersionChange: (v: string) => void;
  onBookChange: (b: string) => void;
  onChapterChange: (c: number) => void;
  loadingVersions: boolean;
  loadingBooks: boolean;
  loadingChapters: boolean;
  t: (key: string) => string;
};

/**
 * One control of the reader's toolbar: a native `<select>` with its own arrow
 * hidden and the design's chevron drawn beside it, so the three read as one row
 * of 36 px boxes (design_handoff_web/PAGES.md §3) while keeping the native
 * dropdown - which is what makes a 66-item book list usable and accessible.
 */
function SelectBox({
  className,
  bold = false,
  value,
  onChange,
  disabled,
  title,
  children,
}: {
  /** The box's width - a literal Tailwind class, plus any below-md layout. */
  className: string;
  bold?: boolean;
  value: string | number;
  onChange: (value: string) => void;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative flex h-9 flex-none items-center rounded-[9px] border border-line bg-surface dark:border-border dark:bg-secondary max-md:h-10 ${className} ${
        disabled ? 'opacity-50' : ''
      }`}
    >
      <select
        value={value}
        onChange={event => onChange(event.target.value)}
        disabled={disabled}
        title={title}
        aria-label={title}
        className={`h-full w-full cursor-pointer appearance-none truncate rounded-[9px] bg-transparent pl-[11px] pr-7 text-[13px] text-ink-body outline-none dark:text-foreground dark:[color-scheme:dark] max-md:text-[16px] ${
          bold ? 'font-semibold' : 'font-medium'
        }`}
      >
        {children}
      </select>
      <ChevronDown
        size={15}
        strokeWidth={2}
        className="pointer-events-none absolute right-[9px] text-ink-muted dark:text-muted-foreground"
      />
    </div>
  );
}

export default function BibleSelector({
  versions,
  books,
  chapters,
  selectedVersion,
  selectedBook,
  selectedChapter,
  onVersionChange,
  onBookChange,
  onChapterChange,
  loadingVersions,
  loadingBooks,
  loadingChapters,
}: Props) {
  const ot = books.filter(b => BIBLE_BOOKS_ORDER.indexOf(normalizeBookName(b)) < 39);
  const nt = books.filter(b => BIBLE_BOOKS_ORDER.indexOf(normalizeBookName(b)) >= 39);

  return (
    <>
      {/* Below md the toolbar wraps into two rows (see BibleViewerSection):
          the translation fills the first, book and chapter the second. The
          `order` values place each box in that arrangement. */}
      <VersionPicker versions={versions} current={selectedVersion} onPick={onVersionChange}>
        <button
          type="button"
          disabled={loadingVersions || versions.length === 0}
          title="Bijbelvertaling"
          className="flex h-9 w-[176px] flex-none items-center gap-1.5 rounded-[9px] border border-line bg-surface pl-[11px] pr-[9px] text-left text-[13px] font-medium text-ink-body outline-none focus-visible:ring-2 focus-visible:ring-teal disabled:opacity-50 dark:border-border dark:bg-secondary dark:text-foreground max-md:order-1 max-md:h-10 max-md:w-auto max-md:min-w-0 max-md:flex-1 max-md:text-[16px]"
        >
          <span className="min-w-0 flex-1 truncate">{versions.find(v => v.id === selectedVersion)?.name ?? 'Laden...'}</span>
          <ChevronDown size={15} strokeWidth={2} className="flex-none text-ink-muted dark:text-muted-foreground" />
        </button>
      </VersionPicker>

      <SelectBox
        className="w-[140px] max-md:order-6 max-md:w-auto max-md:min-w-0 max-md:flex-1"
        bold
        value={selectedBook}
        onChange={onBookChange}
        disabled={loadingBooks || books.length === 0}
        title="Bijbelboek"
      >
        {(loadingBooks || books.length === 0) && (
          <option value="" disabled>{loadingBooks ? '...' : 'Geen boeken'}</option>
        )}
        {ot.length > 0 && (
          <optgroup label="Oude Testament">
            {ot.map(b => <option key={b} value={b}>{b}</option>)}
          </optgroup>
        )}
        {nt.length > 0 && (
          <optgroup label="Nieuwe Testament" style={{ marginTop: '10px' }}>
            {nt.map(b => <option key={b} value={b}>{b}</option>)}
          </optgroup>
        )}
      </SelectBox>

      <SelectBox
        className="w-[62px] max-md:order-7 max-md:w-[72px]"
        bold
        value={selectedChapter}
        onChange={value => onChapterChange(Number(value))}
        disabled={loadingChapters || chapters.length === 0}
        title="Hoofdstuk"
      >
        {(loadingChapters || chapters.length === 0) && (
          <option value={0} disabled>{loadingChapters ? '...' : '-'}</option>
        )}
        {chapters.map(c => <option key={c} value={c}>{c}</option>)}
      </SelectBox>
    </>
  );
}
