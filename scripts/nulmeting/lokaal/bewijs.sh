#!/usr/bin/env bash
# Builds origin/main and this checkout, runs both against a throwaway local
# database and prints every difference: public pages, app API, 19 screens behind
# the login. Nothing leaves this machine and nothing touches the real database.
#
#   scripts/nulmeting/lokaal/bewijs.sh            compare with origin/main
#   scripts/nulmeting/lokaal/bewijs.sh --taal de  only build and run <taal> on port 3103, leave it running
set -euo pipefail
REPO=$(git rev-parse --show-toplevel); HERE=$REPO/scripts/nulmeting/lokaal
export WERK=${WERK:-$HOME/.bijbelstudie-bewijs}; mkdir -p "$WERK/db"; cd "$REPO"
export NO_PROXY=localhost,127.0.0.1 NODE_NO_WARNINGS=1 NODE_USE_ENV_PROXY=1 NEXT_TELEMETRY_DISABLED=1
MONGO=mongodb-linux-x86_64-ubuntu2404-8.0.4
[ -x "$WERK/mongod" ] || { curl -sSfL "https://fastdl.mongodb.org/linux/$MONGO.tgz" | tar xz -C "$WERK"; mv "$WERK/$MONGO/bin/mongod" "$WERK/mongod"; rm -rf "${WERK:?}/$MONGO"; }
(exec 3<>/dev/tcp/127.0.0.1/27099) 2>/dev/null || "$WERK/mongod" --dbpath "$WERK/db" --port 27099 --bind_ip 127.0.0.1 --fork --logpath "$WERK/mongod.log" >/dev/null
# Placeholders: the build wants them to exist, no service is ever called.
export MONGODB_URI=mongodb://127.0.0.1:27099/bstest NEXTAUTH_SECRET=alleen-lokaal STRIPE_SECRET_KEY=sk_test_lokaal STRIPE_WEBHOOK_SECRET=whsec_lokaal

bouw() { (cd "$1"; [ -d node_modules ] || npm ci --no-audit --no-fund >/dev/null; { [ ! -f scripts/i18n/voorbereid.mjs ] || node scripts/i18n/voorbereid.mjs; } && npx next build >"$WERK/build-$2.log" 2>&1 || { tail -30 "$WERK/build-$2.log"; exit 1; }); }
start() {
  # npx leaves its server behind when it is killed, and an old build on this port would be compared instead of the new one.
  fuser -k "$2/tcp" >/dev/null 2>&1 && sleep 1
  PIDS+=" "; (cd "$1"; NEXTAUTH_URL="http://localhost:$2" exec npx next start -p "$2" >"$WERK/server-$2.log" 2>&1) & PIDS+="$!"
  for _ in $(seq 60); do curl -sf -o /dev/null "http://localhost:$2/login" || curl -s -o /dev/null "http://localhost:$2/" && return; sleep 1; done; exit 1
}
PIDS=""
if [ "${1:-}" = --taal ]; then
  export NEXT_PUBLIC_SITE_LOCALE=$2; bouw "$REPO" "$2"; git checkout -q tsconfig.json; start "$REPO" 3103
  echo "http://localhost:3103 draait in $2"; exit 0
fi
trap 'for p in $PIDS; do pkill -P "$p" 2>/dev/null || true; kill "$p" 2>/dev/null || true; done; fuser -k 3101/tcp 3102/tcp >/dev/null 2>&1 || true' EXIT
git fetch -q origin main
[ -d "$WERK/main" ] || git worktree add -q --detach "$WERK/main" origin/main
git -C "$WERK/main" checkout -q --force --detach origin/main
[ "$(cat "$WERK/main.sha" 2>/dev/null)" = "$(git rev-parse origin/main)" ] || { bouw "$WERK/main" main; git rev-parse origin/main >"$WERK/main.sha"; }
bouw "$REPO" nieuw; git checkout -q tsconfig.json
start "$WERK/main" 3101; start "$REPO" 3102
for n in 1 2; do
  node scripts/nulmeting/crawl.mjs "$WERK/p$n.json.gz" --base "http://localhost:310$n" >/dev/null 2>&1
  node scripts/nulmeting/api.mjs "$WERK/a$n.json.gz" --base "http://localhost:310$n" >/dev/null 2>&1
  node "$HERE/seed.mjs" >/dev/null; python3 "$HERE/screens.py" "http://localhost:310$n" "$WERK/s$n.json" | sed -n 1,2p
done
node scripts/nulmeting/compare.mjs "$WERK/p1.json.gz" "$WERK/p2.json.gz" --tekst | tail -40 || true
node scripts/nulmeting/compare.mjs "$WERK/a1.json.gz" "$WERK/a2.json.gz" | tail -20 || true
python3 "$HERE/vergelijk.py" "$WERK/s1.json" "$WERK/s2.json"
