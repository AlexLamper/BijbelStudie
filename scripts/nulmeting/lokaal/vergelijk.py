"""Differences between two outputs of screens.py. The invite code is random per account and is ignored."""
import difflib, json, re, sys

def norm(v):
    items = v.split() if isinstance(v, str) else v
    return [re.sub(r"code=\w+", "code=*", x) for x in items]

a, b = (json.load(open(f)) for f in sys.argv[1:3])
n = 0
for page in a:
    if page == "_errors":
        continue
    for field in ("url", "text", "attrs"):
        x, y = norm(a[page][field]), norm(b[page][field])
        if x != y:
            n += 1
            print(page, field, [l for l in difflib.unified_diff(x, y, lineterm="", n=0) if l[:1] in "+-" and l[:3] not in ("+++", "---")][:10])
print(f"{len(a) - 1} schermen, {n} verschillen")
sys.exit(1 if n else 0)
