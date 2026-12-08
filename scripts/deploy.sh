#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> pull images (tag: ${IMAGE_TAG:-latest})"
docker compose pull server nginx

echo "==> start"
docker compose up -d --wait

echo "==> recreate nginx (pick up fresh config files)"
docker compose up -d --force-recreate --no-deps --wait nginx

echo "==> remove old images"
docker image prune -f

echo "==> status"
docker compose ps
curl -fsS https://ichgram-social.duckdns.org/api/v1/health
echo
echo "==> deploy done"
