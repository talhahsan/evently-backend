#!/bin/sh
set -eu

cd /usr/src/app

if [ ! -x node_modules/.bin/tsx ]; then
  npm install
fi

npm run prisma:generate

exec npm run dev
