#!/usr/bin/env bash
# -----------------------------------------------------------------------------
# run.sh – Launches the entire web app (NestJS backend + React/Vite frontend)
#          1. Checks dependencies (Node, npm, psql)
#          2. Creates the PostgreSQL database if it doesn't exist
#          3. Installs backend dependencies and runs TypeORM migrations
#          4. Starts the backend in the background
#          5. Installs frontend dependencies and starts the client
# -----------------------------------------------------------------------------
set -e

# Database configuration
DB_NAME="notesdb"
DB_USER="root"
DB_PASSWORD="root"
DB_HOST="localhost"
DB_PORT="5432"


function info() { echo -e "\033[1;34m[INFO]\033[0m $1"; }
function ok()   { echo -e "\033[1;32m[DONE]\033[0m $1"; }
function err()  { echo -e "\033[1;31m[ERROR]\033[0m $1"; }


info "Checking required tools..."

command -v node >/dev/null 2>&1 || { err "Node.js is not installed."; exit 1; }
command -v npm  >/dev/null 2>&1 || { err "npm is not installed.";    exit 1; }
command -v psql >/dev/null 2>&1 || { err "psql is not installed.";   exit 1; }

ok "All required tools are present"


info "Verifying database “$DB_NAME”..."

if ! PGPASSWORD=$DB_PASSWORD psql -U "$DB_USER" -h "$DB_HOST" -p "$DB_PORT" -d postgres\
     -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'" | grep -q 1; then
  info "Creating database $DB_NAME..."
  PGPASSWORD=$DB_PASSWORD createdb -U "$DB_USER" -h "$DB_HOST" -p "$DB_PORT" "$DB_NAME"
  ok "Database created"
else
  ok "Database already exists"
fi


info "Installing backend dependencies..."
pushd backend >/dev/null

npm install

info "Running TypeORM migrations..."
npm run migration:run

info "Starting NestJS backend..."
npm run start & 
BACKEND_PID=$!

popd >/dev/null
ok "Backend is running (PID $BACKEND_PID)"


info "Installing frontend dependencies..."
pushd frontend >/dev/null

npm install

info "Starting Vite dev server (http://localhost:5173)..."
npm run dev

popd >/dev/null


