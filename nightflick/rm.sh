#!/bin/bash
# revisão do molde: rm.sh saida "ids" [query]
[ -z "$NB" ] && node src/molde/build.mjs $2 2>&1 | grep -E "tris|ERRO|   at |vazio|paleta"
i=0; for l in $(echo $2 | tr ',' '\n' | xargs -n4 | tr ' ' ','); do node src/build/shot.mjs $R/$1$i.jpg "ids=$l&${3:-per=1&v=f,q,b&w=420&h=520&a=idle&t=1}&dir=glb2" & i=$((i+1)); done; wait
