# my-app-backend

Backend REST API per la gestione utenti, costruito con Node.js + Express + PostgreSQL e containerizzato con Docker.

## Prerequisiti

- [Docker](https://docs.docker.com/get-docker/) installato
- [Docker Compose](https://docs.docker.com/compose/install/) installato (incluso in Docker Desktop)

## Setup

1. Copia il file delle variabili d'ambiente:

   ```bash
   cp .env.example .env
   ```

2. Apri `.env` e personalizza i valori se necessario (le impostazioni di default funzionano subito).

## Avvio

```bash
docker compose up --build
```

Al primo avvio Docker scarica le immagini, installa le dipendenze e popola il database con 5 utenti di esempio. Attendi i log:

```
Connessione al DB riuscita
Server in ascolto su porta 3000
```

## Stop

Ferma i container mantenendo i dati:

```bash
docker compose down
```

Ferma i container **e cancella tutti i dati** (volume PostgreSQL):

```bash
docker compose down -v
```

## API

URL base: `http://localhost:3000`

| Metodo | Path              | Descrizione                  |
|--------|-------------------|------------------------------|
| GET    | `/`               | Health check                 |
| GET    | `/api/users`      | Lista tutti gli utenti       |
| GET    | `/api/users/:id`  | Singolo utente per ID        |

### Esempi

```bash
# Health check
curl http://localhost:3000/

# Tutti gli utenti
curl http://localhost:3000/api/users

# Utente con ID 1
curl http://localhost:3000/api/users/1

# Utente non esistente (404)
curl http://localhost:3000/api/users/999
```
