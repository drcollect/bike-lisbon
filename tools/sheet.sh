#!/bin/zsh
# tools/sheet.sh out.png "query1" "query2" … : several views at once on one contact sheet
cd "${0:A:h}/.."; out=$1; shift; n=0; for q in "$@"; do n=$((n+1)); (WAIT=60000 node tools/shot.mjs "/?dpr=1&$q" shots/_s$n.png 1200 760 2>&1 | grep -v "vite\|saved" | cut -c1-500) & (( n % 3 == 0 )) && wait; done; wait
.venv/bin/python -c "
import sys; from PIL import Image; n=int(sys.argv[2]); w=2 if n>1 else 1; o=Image.new('RGB',(1200*w,760*((n+w-1)//w)))
for i in range(n): o.paste(Image.open(f'shots/_s{i+1}.png').convert('RGB'),((i%w)*1200,(i//w)*760))
o.resize((o.width*2//3,o.height*2//3)).save(sys.argv[1])" $out $n
