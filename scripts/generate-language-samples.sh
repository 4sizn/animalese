#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
JA_OUT="$ROOT_DIR/apps/demo/public/samples/ja"
EN_OUT="$ROOT_DIR/apps/demo/public/samples/en"
TMP_DIR="$ROOT_DIR/.tmp-sample-build"

mkdir -p "$JA_OUT" "$EN_OUT" "$TMP_DIR"
rm -f "$TMP_DIR"/*.aiff

# Japanese base samples (token:text)
JA_SPECS="
a:あ
k:か
s:さ
t:た
n:な
h:は
m:ま
y:や
r:ら
w:わ
"

echo "$JA_SPECS" | while IFS=: read -r token text; do
  [ -z "${token:-}" ] && continue
  aiff="$TMP_DIR/ja-${token}.aiff"
  say -v "Eddy (일본어(일본))" -r 320 -o "$aiff" "$text"
  ffmpeg -y -i "$aiff" \
    -af "asetrate=44100*1.52,atempo=0.66,highpass=f=360,lowpass=f=4600,atrim=0:0.10,afade=t=out:st=0.075:d=0.025" \
    -ac 1 -ar 44100 -codec:a libmp3lame -q:a 4 -f mp3 "$JA_OUT/${token}.padata" >/dev/null 2>&1
  rm -f "$aiff"
done

# English base samples (token:text)
EN_SPECS="
a:ah
b:buh
c:kuh
d:duh
e:eh
f:fuh
g:guh
h:huh
i:ee
j:juh
k:kuh
l:luh
m:muh
n:nuh
o:oh
p:puh
q:kyu
r:ruh
s:suh
t:tuh
u:oo
v:vuh
w:wuh
x:ks
y:yuh
z:zuh
"

echo "$EN_SPECS" | while IFS=: read -r token text; do
  [ -z "${token:-}" ] && continue
  aiff="$TMP_DIR/en-${token}.aiff"
  say -v "Samantha" -r 280 -o "$aiff" "$text"
  ffmpeg -y -i "$aiff" \
    -af "asetrate=44100*1.38,atempo=0.72,highpass=f=280,lowpass=f=4300,atrim=0:0.12,afade=t=out:st=0.09:d=0.03" \
    -ac 1 -ar 44100 -codec:a libmp3lame -q:a 4 -f mp3 "$EN_OUT/${token}.padata" >/dev/null 2>&1
  rm -f "$aiff"
done

echo "Generated samples:"
echo "- $JA_OUT ($(ls -1 "$JA_OUT" | wc -l | tr -d ' ' ) files)"
echo "- $EN_OUT ($(ls -1 "$EN_OUT" | wc -l | tr -d ' ' ) files)"
