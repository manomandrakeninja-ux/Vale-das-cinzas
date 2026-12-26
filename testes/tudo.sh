#!/bin/bash
# tudo.sh teste teste…: roda vários e falha se algum der erro no jogo
cd "$(dirname "$0")";r=0
for t in "$@";do echo "== $t";timeout 420 node t.js ./$t.js >saida.txt 2>&1;if grep -v "GL Driver\|ERR_F" saida.txt | grep -E "ERRO|con |rror:";then r=1;fi;done
echo "fim, código $r";exit $r
