# RUN.md

## Comandi

```bash
# Docker (workflow principale)
docker compose up --build -d                            # avvio (dati DB preservati)
docker compose down -v && docker compose up --build -d  # reset completo (cambio schema)
docker compose logs -f api                              # log in tempo reale

# Sviluppo locale
npm run start:dev   # hot reload
npm run build       # compila TypeScript → dist/
npm run parse-excel # rigenera data/json/ dai file Excel
```

## Struttura

```
src/
  main.ts / app.module.ts
  entities/   → 18 entità TypeORM (una per tabella)
  census/     → 20 endpoint /api/census/*
  profile/    → GET /api/profile/:cuatm  (16 query in Promise.all)
  locations/  → lista, albero, ricerca, per CUATM
  infographics/ → catalogo statico + dati per slug
scripts/
  db.js           → pool CommonJS per gli script
  seed-db.js      → seed idempotente (chiamato da main.ts all'avvio)
  parse-excel.js  → Excel → data/json/
docker/init.sql   → schema PostgreSQL (synchronize: false — TypeORM non tocca lo schema)
data/json/        → JSON intermedi (input al seed)
openapi.yaml      → spec OpenAPI manuale (editor.swagger.io)
```

## Note chiave

| Cosa | Dettaglio |
|---|---|
| CUATM | Codice 7 cifre. `0000000` = nazionale, `0100000` = Mun. Chișinău |
| Re-seed | Cambia `SOURCE` in `seed-db.js` → `down -v && up --build` (attuale: `RPL2024v5`) |
| `work_location` | Nessun `geo_unit_id` — sempre dati nazionali |
| `ethnicity_secondary` | Solo `0000000` e `0100000` |
| `literacy` | Solo nazionale, param `?cuatm=` (non path) |
| `ethnicity.percent` | Popolato solo per `0000000` 2024+2014 (foglio 5.1); NULL per raioane/località |
| Route order | `secondary/:cuatm` prima di `/:cuatm`; `/search` e `/tree` prima di `/:cuatm` |

## Database

`geographic_units` è la tabella pivot centrale. Tutte le tabelle dati la referenziano tramite `geo_unit_id` (One-to-Many). Ha anche un'auto-referenza `parent_id` per la gerarchia nazionale → municipalità → raion → località.

### Schema tabelle

| Tabella | Colonne principali | Note |
|---|---|---|
| `geographic_units` | `cuatm`, `name`, `type`, `parent_id` | pivot |
| `population_history` | `census_year`, `census_date`, `total`, `urban`, `rural`, `density`, `male`, `female` | no FK |
| `population_stats` | `geo_unit_id`, `year`, `total`, `urban`, `rural`, `male`, `female`, `density` | UNIQUE(geo_unit_id, year) |
| `age_distribution` | `geo_unit_id`, `year`, `age_group`, `total`, `male`, `female`, `urban`, `rural` | |
| `marital_status` | `geo_unit_id`, `year`, `total_15plus`, `never_married`, `married`, `widowed`, `divorced` + `_m/_f` | UNIQUE(geo_unit_id, year) |
| `ethnicity` | `geo_unit_id`, `year`, `ethnicity_name`, `count`, **`percent`** | percent solo per `0000000` |
| `ethnicity_secondary` | `geo_unit_id`, `year`, `first_ethnicity`, `second_ethnicity`, `persons`, `percent` | solo `0000000` e `0100000` |
| `religion` | `geo_unit_id`, `year`, `religion_name`, `count` | |
| `language_data` | `geo_unit_id`, `year`, `type`, `language`, `total`, `urban`, `rural` | type: mother/spoken/known |
| `education` | `geo_unit_id`, `year`, `level`, `total`, `percent`, `male`, `female`, `urban`, `rural` | |
| `continuing_education` | `geo_unit_id`, `year`, `age_group`, `total`, `continuing` | UNIQUE(geo_unit_id, year, age_group) |
| `literacy` | `geo_unit_id`, `year`, `age_group`, `total_10plus`, `literate`, `illiterate` | solo nazionale |
| `employment` | `geo_unit_id`, `year`, `total_15plus`, `labor_force`, `occupied`, `unemployed`, `inactive`, `participation_rate`, `inactivity_rate` | UNIQUE(geo_unit_id, year) |
| `economic_sectors` | `geo_unit_id`, `year`, `sector`, `count`, `percent` | |
| `occupation` | `geo_unit_id`, `year`, `occupation_group`, `persons`, `percent` | |
| `work_location` | `year`, `region`, `total_occupied`, `same_locality`, `other_locality_same_raion`, `other_raion`, `same_region`, `other_region`, `no_fixed`, `abroad` | no FK |
| `birth_place` | `geo_unit_id`, `year`, `total`, `total_declared`, `born_in_moldova`, `born_abroad`, `not_declared`, `same_locality`, `same_raion_diff_locality`, `diff_raion_municipiu` | UNIQUE(geo_unit_id, year) |
| `seed_log` | `source`, `seeded_at` | idempotenza seed |

### Diagramma ER

```mermaid
erDiagram
    geographic_units {
        int id PK
        varchar cuatm UK
        varchar name
        varchar type
        int parent_id FK
    }
    population_stats {
        int id PK
        int geo_unit_id FK
        int year
        int total
        int urban
        int rural
        int male
        int female
        numeric density
    }
    age_distribution {
        int id PK
        int geo_unit_id FK
        int year
        varchar age_group
        int total
        int male
        int female
        int urban
        int rural
    }
    marital_status {
        int id PK
        int geo_unit_id FK
        int year
        int total_15plus
        int never_married
        int married
        int widowed
        int divorced
    }
    ethnicity {
        int id PK
        int geo_unit_id FK
        int year
        varchar ethnicity_name
        int count
        numeric percent
    }
    ethnicity_secondary {
        int id PK
        int geo_unit_id FK
        int year
        varchar first_ethnicity
        varchar second_ethnicity
        int persons
        numeric percent
    }
    religion {
        int id PK
        int geo_unit_id FK
        int year
        varchar religion_name
        int count
    }
    language_data {
        int id PK
        int geo_unit_id FK
        int year
        varchar type
        varchar language
        int total
        int urban
        int rural
    }
    education {
        int id PK
        int geo_unit_id FK
        int year
        varchar level
        int total
        numeric percent
        int male
        int female
        int urban
        int rural
    }
    continuing_education {
        int id PK
        int geo_unit_id FK
        int year
        varchar age_group
        int total
        int continuing
    }
    literacy {
        int id PK
        int geo_unit_id FK
        int year
        varchar age_group
        int total_10plus
        int literate
        int illiterate
    }
    employment {
        int id PK
        int geo_unit_id FK
        int year
        int total_15plus
        int labor_force
        int occupied
        int unemployed
        int inactive
        numeric participation_rate
        numeric inactivity_rate
    }
    economic_sectors {
        int id PK
        int geo_unit_id FK
        int year
        varchar sector
        int count
        numeric percent
    }
    occupation {
        int id PK
        int geo_unit_id FK
        int year
        varchar occupation_group
        int persons
        numeric percent
    }
    birth_place {
        int id PK
        int geo_unit_id FK
        int year
        int total
        int born_in_moldova
        int born_abroad
        int same_locality
        int same_raion_diff_locality
        int diff_raion_municipiu
    }
    work_location {
        int id PK
        int year
        varchar region
        int total_occupied
        int same_locality
        int other_raion
        int abroad
    }
    population_history {
        int id PK
        int census_year
        date census_date
        numeric total
        numeric urban
        numeric rural
        numeric density
    }
    seed_log {
        int id PK
        varchar source
        timestamp seeded_at
    }

    geographic_units ||--o{ geographic_units : "parent_id (gerarchia)"
    geographic_units ||--o{ population_stats : "geo_unit_id"
    geographic_units ||--o{ age_distribution : "geo_unit_id"
    geographic_units ||--o{ marital_status : "geo_unit_id"
    geographic_units ||--o{ ethnicity : "geo_unit_id"
    geographic_units ||--o{ ethnicity_secondary : "geo_unit_id"
    geographic_units ||--o{ religion : "geo_unit_id"
    geographic_units ||--o{ language_data : "geo_unit_id"
    geographic_units ||--o{ education : "geo_unit_id"
    geographic_units ||--o{ continuing_education : "geo_unit_id"
    geographic_units ||--o{ literacy : "geo_unit_id"
    geographic_units ||--o{ employment : "geo_unit_id"
    geographic_units ||--o{ economic_sectors : "geo_unit_id"
    geographic_units ||--o{ occupation : "geo_unit_id"
    geographic_units ||--o{ birth_place : "geo_unit_id"
```

### Tabelle senza FK

| Tabella | Motivo |
|---|---|
| `population_history` | Serie storica nazionale grezza, nessuna georeferenziazione per unità |
| `work_location` | Usa `region VARCHAR` invece di `geo_unit_id` — sempre dati nazionali |
| `seed_log` | Controllo interno idempotenza del seeding |
