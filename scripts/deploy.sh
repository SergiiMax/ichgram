#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

export BUILDX_NO_DEFAULT_ATTESTATIONS=1

echo "==> git pull"
git pull --ff-only

echo "==> build and start"
docker compose up -d --build --wait

echo "==> recreate nginx (pick up fresh config files)"
docker compose up -d --force-recreate --no-deps --wait nginx


echo "==> remove old images"
docker image prune -f

echo "==> status"
docker compose ps
curl -fsS https://ichgram-social.duckdns.org/api/v1/health
echo
echo "==> deploy done"
