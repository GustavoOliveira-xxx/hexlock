#!/bin/bash
# uso: strips.sh saida "id:estado,..." [query]  -> folhas em paralelo de 8 tiras
R=${R:-revisao};i=0;echo $2|tr ',' '\n'|xargs -n${N:-8}|tr ' ' ',' > $R/st.txt
while read l;do node src/build/shot.mjs $R/$1$i.jpg "rows=$l&${3:-n=6}" & i=$((i+1));[ $((i%4)) = 0 ]&&wait;done < $R/st.txt;wait
