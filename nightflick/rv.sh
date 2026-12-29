#!/bin/bash
# uso: rv.sh saida "ids" [query]   (NB=1 pula a construção)
R=${R:-revisao}; mkdir -p $R
[ -z "$NB" ] && node src/build/build.mjs $(echo $2|tr ',' ' ') 2>&1 | grep -E "tris|ERRO|   at |Error|vazio|paleta"
# folhas em paralelo de 4 skins
i=0; echo $2 | tr ',' '\n' | xargs -n4 | while read l; do echo "$l"|tr ' ' ','; done > $R/lotes.txt
while read l; do node src/build/shot.mjs $R/$1$i.jpg "ids=$l&${3:-per=2&v=f,q,b&w=330&h=420&a=idle&t=1}" & i=$((i+1)); done < $R/lotes.txt; wait
