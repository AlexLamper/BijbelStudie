"""Split the Unbound module's merged verses back into real verses.

The Statenvertaling in public/data comes from the Unbound Bible import, which
was keyed to a versification with fewer verses than the Dutch text has. Where
the SV has verses the scheme had no room for, the importer appended them to the
last verse of the chapter inside brackets:

    ... dat de rechtvaardige wankele. [ (Psalms 55:24) Maar Gij, o God! ... ]

That is not a reading note, it is two verses in one record, and it was being
shown to readers verbatim - in the chapter, in the share image and in the verse
of the day.

Every one of the 80 cases is the last verse of its chapter and every appended
verse number follows on from it, so splitting them appends verse numbers and
never renumbers an existing one. Notes, highlights and cross-references anchor
on (book, chapter, verse), so none of them move.

Only this exact shape is touched. The KJV's `[(but) he that acknowledgeth...]`
in 1 John 2:23 is the translators' own bracket for words not in the Greek, and
it is left alone: the pattern here requires a `(Book chapter:verse)` reference
right after the bracket.
"""
import json, os, re, sys, glob

SEG = re.compile(r'\[\s*\(([^()]+?)\s+(\d+):(\d+)\)\s*(.*?)\s*\](?=\s*(?:\[|$))', re.S)
ROOT = 'public/data/bibles/statenvertaling'


def split_verse(text):
    """-> (head, [(verse_no, text), ...]) or None when there is nothing to split."""
    segs = SEG.findall(text)
    if not segs:
        return None
    head = text[: text.index('[')].strip()
    return head, [(int(n), t.strip()) for (_b, _c, n, t) in segs]


def fix_chapter(path, chapter_no, report):
    chapter = json.load(open(path, encoding='utf-8'))
    changed = False
    for key in sorted(chapter, key=lambda k: int(k) if k.isdigit() else 0):
        value = chapter[key]
        if not isinstance(value, str) or '[' not in value:
            continue
        split = split_verse(value)
        if split is None:
            report.append(('unparsed', path, key))
            continue
        head, extras = split
        if not head:
            report.append(('empty-head', path, key))
            continue
        expected = int(key)
        for number, body in extras:
            expected += 1
            if number != expected or str(number) in chapter or not body:
                report.append(('refused', path, key, number))
                break
        else:
            chapter[key] = head
            for number, body in extras:
                chapter[str(number)] = body
            changed = True
    if changed:
        ordered = {str(n): chapter[str(n)] for n in sorted(int(k) for k in chapter)}
        with open(path, 'w', encoding='utf-8') as fh:
            # The existing files are compact and carry no trailing newline;
            # match them so the diff is content and nothing else.
            json.dump(ordered, fh, ensure_ascii=False, separators=(',', ':'))
    return changed


def main():
    report = []
    touched = 0
    for path in sorted(glob.glob(os.path.join(ROOT, '*', '*.json'))):
        if path.endswith('chapters.json'):
            continue
        number = int(re.search(r'(\d+)\.json$', os.path.basename(path)).group(1))
        if fix_chapter(path, number, report):
            touched += 1
    print(f'chapter files rewritten: {touched}')
    if report:
        print('REFUSED, left untouched:')
        for row in report:
            print('  ', row)
        sys.exit(1)


if __name__ == '__main__':
    main()
