#!/bin/sh
cd "$(dirname "$0")/servidor"
command -v node >/dev/null 2>&1 || { echo "Necesitas instalar Node.js desde https://nodejs.org (version LTS)"; exit 1; }
node servidor.js
