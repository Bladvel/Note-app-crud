# Notes Web App

The stack is split into a NestJS REST API and a React + Vite front-end, both written in TypeScript and backed by PostgreSQL.

---

## Prerequisites — Exact Versions

| Layer / Tool | Required version |
|--------------|-----------------|
| **Node.js**  | **22.17.1** |
| **npm**      | **11.5.1**       |
| **PostgreSQL server + client (`psql`, `createdb`)** | **16.9** |
| **Bash or Zsh** | Any modern version |
| **Git** | ≥ 2.30 | 


---


# Start PostgreSQL and create the 'root' role once:
sudo service postgresql start
sudo -u postgres psql -c "CREATE ROLE root WITH LOGIN PASSWORD 'root' CREATEDB;"