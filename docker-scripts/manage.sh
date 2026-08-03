#!/bin/sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT_DIR"

if [ ! -f .env ]; then
  echo "Missing .env file. Run: cp .env.example .env" >&2
  exit 1
fi

compose() {
  DOCKER_ENV_FILE=.env docker compose "$@"
}

wait_for_postgres() {
  compose up -d postgres

  while :; do
    if compose exec -T postgres sh -lc 'pg_isready -U "$POSTGRES_USER" -d postgres >/dev/null 2>&1'; then
      break
    fi
    sleep 1
  done
}

ensure_database() {
  wait_for_postgres

  compose exec -T postgres sh -lc '
    if ! psql -U "$POSTGRES_USER" -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname = '\''$POSTGRES_DB'\''" | grep -q 1; then
      psql -U "$POSTGRES_USER" -d postgres -c "CREATE DATABASE \"$POSTGRES_DB\";"
    fi
  '
}

run_api_task() {
  compose run --rm --no-deps api sh -lc "$1"
}

sync_database() {
  ensure_database
  run_api_task "npm run prisma:generate && npm run prisma:deploy"
}

command_name=${1:-help}
service_name=${2:-api}

case "$command_name" in
  up)
    compose up -d --build postgres redis mongo
    sync_database
    compose up -d api
    ;;
  infra)
    compose up -d postgres redis mongo
    ;;
  down)
    if [ "${2:-}" = "--volumes" ]; then
      compose down -v
    else
      compose down
    fi
    ;;
  restart)
    compose restart "$service_name"
    ;;
  logs)
    compose logs -f "$service_name"
    ;;
  ps)
    compose ps
    ;;
  shell)
    compose exec api sh
    ;;
  db-sync|migrate)
    sync_database
    ;;
  seed)
    sync_database
    run_api_task "npm run seed"
  ;;
  bootstrap|init)
    compose up -d --build postgres redis mongo
    sync_database
    run_api_task "npm run seed"
    compose up -d api
    ;;
  build)
    compose build api
    ;;
  help|--help|-h)
    cat <<'EOF'
Usage: ./docker-scripts/manage.sh <command>

Commands:
  up                 Build infra, create the DB if needed, apply Prisma migrations, then start api
  bootstrap          Same as up, then seed the database
  init               Alias for bootstrap
  infra              Start postgres, redis, and mongo only
  down [--volumes]   Stop the stack, optionally removing volumes
  restart [service]  Restart a service (default: api)
  logs [service]     Follow logs for a service (default: api)
  ps                 Show compose status
  shell              Open a shell in the api container
  db-sync            Create the DB if missing, then apply checked-in Prisma migrations
  migrate            Alias for db-sync
  seed               Ensure DB/schema, then seed the database
  build              Rebuild the api image
EOF
    ;;
  *)
    echo "Unknown command: $command_name" >&2
    echo "Run ./docker-scripts/manage.sh help" >&2
    exit 1
    ;;
esac
