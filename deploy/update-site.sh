#!/bin/sh
# Builds the Bonwei website on the VPS and puts it live. Run it from anywhere:
#
#     sh ~/bonewei/deploy/update-site.sh
#
# It pulls the latest code, builds it inside a Node container (nothing to install on the server but Docker),
# copies the result next to the restaurant software and tells its Caddy to reload.
# APP_DIR is where the restaurant software is cloned (default: ~/restaurant-app).
set -eu

SITE_DIR=$(cd "$(dirname "$0")/.." && pwd)
APP_DIR=${APP_DIR:-$HOME/restaurant-app}
DEPLOY_DIR="$APP_DIR/deploy"

[ -f "$DEPLOY_DIR/docker-compose.yml" ] || { echo "Restaurant software not found in $APP_DIR (set APP_DIR=...)"; exit 1; }

echo "1/4  Latest code"
git -C "$SITE_DIR" pull --ff-only

echo "2/4  Building the website"
docker run --rm -v "$SITE_DIR":/site -w /site -e SITE_URL=https://bonwei.pk node:24-slim \
  sh -c "npm ci --no-audit --no-fund && npm run build"

echo "3/4  Putting it live"
mkdir -p "$DEPLOY_DIR/www" "$DEPLOY_DIR/sites"
rm -rf "$DEPLOY_DIR/www/bonwei.new"
cp -R "$SITE_DIR/dist" "$DEPLOY_DIR/www/bonwei.new"
# swap in one step, so visitors never see a half-copied site
[ -d "$DEPLOY_DIR/www/bonwei" ] && mv "$DEPLOY_DIR/www/bonwei" "$DEPLOY_DIR/www/bonwei.old"
mv "$DEPLOY_DIR/www/bonwei.new" "$DEPLOY_DIR/www/bonwei"
rm -rf "$DEPLOY_DIR/www/bonwei.old"
cp "$SITE_DIR/deploy/bonwei.caddy" "$DEPLOY_DIR/sites/bonwei.caddy"

echo "4/4  Reloading Caddy"
cd "$DEPLOY_DIR"
docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile

echo "Done: https://bonwei.pk"
