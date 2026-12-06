#!/bin/zsh
cd "$(dirname "$0")"
echo "Uruchamiam BacktoRoots (Angular) na http://localhost:4200 ..."
(sleep 4 && open "http://localhost:4200") &
npm start
