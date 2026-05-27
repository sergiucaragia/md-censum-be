
-- ============================================================
-- Census RPL 2024 — Moldova
-- ============================================================

CREATE TABLE IF NOT EXISTS geographic_units (
  id        SERIAL PRIMARY KEY,
  cuatm     VARCHAR(20) UNIQUE,
  name      VARCHAR(200) NOT NULL,
  type      VARCHAR(20)  NOT NULL,
  parent_id INT REFERENCES geographic_units(id),
  area_km2  NUMERIC
);

CREATE TABLE IF NOT EXISTS population_history (
  id          SERIAL PRIMARY KEY,
  census_year INT,
  census_date DATE,
  total       NUMERIC,
  urban       NUMERIC,
  rural       NUMERIC,
  density     NUMERIC,
  male        NUMERIC,
  female      NUMERIC
);

CREATE TABLE IF NOT EXISTS population_stats (
  id          SERIAL PRIMARY KEY,
  geo_unit_id INT REFERENCES geographic_units(id),
  year        INT,
  total       INT,
  urban       INT,
  rural       INT,
  male        INT,
  female      INT,
  density     NUMERIC,
  UNIQUE(geo_unit_id, year)
);

CREATE TABLE IF NOT EXISTS age_distribution (
  id          SERIAL PRIMARY KEY,
  geo_unit_id INT REFERENCES geographic_units(id),
  year        INT,
  age_group   VARCHAR(10),
  total       INT,
  male        INT,
  female      INT,
  urban       INT,
  rural       INT
);

CREATE TABLE IF NOT EXISTS marital_status (
  id               SERIAL PRIMARY KEY,
  geo_unit_id      INT REFERENCES geographic_units(id),
  year             INT,
  total_15plus     INT,
  never_married    INT,
  never_married_m  INT,
  never_married_f  INT,
  married          INT,
  married_m        INT,
  married_f        INT,
  widowed          INT,
  widowed_m        INT,
  widowed_f        INT,
  divorced         INT,
  divorced_m       INT,
  divorced_f       INT,
  UNIQUE(geo_unit_id, year)
);

CREATE TABLE IF NOT EXISTS ethnicity (
  id             SERIAL PRIMARY KEY,
  geo_unit_id    INT REFERENCES geographic_units(id),
  year           INT,
  ethnicity_name VARCHAR(100),
  count          INT,
  percent        NUMERIC,
  UNIQUE(geo_unit_id, year, ethnicity_name)
);

CREATE TABLE IF NOT EXISTS ethnicity_secondary (
  id               SERIAL PRIMARY KEY,
  geo_unit_id      INT REFERENCES geographic_units(id),
  year             INT,
  first_ethnicity  VARCHAR(100),
  second_ethnicity VARCHAR(100),
  persons          INT,
  percent          NUMERIC,
  UNIQUE(geo_unit_id, year, first_ethnicity, second_ethnicity)
);

CREATE TABLE IF NOT EXISTS religion (
  id            SERIAL PRIMARY KEY,
  geo_unit_id   INT REFERENCES geographic_units(id),
  year          INT,
  religion_name VARCHAR(100),
  count         INT,
  UNIQUE(geo_unit_id, year, religion_name)
);

CREATE TABLE IF NOT EXISTS language_data (
  id          SERIAL PRIMARY KEY,
  geo_unit_id INT REFERENCES geographic_units(id),
  year        INT,
  type        VARCHAR(10),
  language    VARCHAR(100),
  total       INT,
  urban       INT,
  rural       INT,
  UNIQUE(geo_unit_id, year, type, language)
);

CREATE TABLE IF NOT EXISTS education (
  id          SERIAL PRIMARY KEY,
  geo_unit_id INT REFERENCES geographic_units(id),
  year        INT,
  level       VARCHAR(100),
  total       INT,
  percent     NUMERIC,
  male        INT,
  female      INT,
  urban       INT,
  rural       INT
);

CREATE TABLE IF NOT EXISTS continuing_education (
  id          SERIAL PRIMARY KEY,
  geo_unit_id INT REFERENCES geographic_units(id),
  year        INT,
  age_group   VARCHAR(10),
  total       INT,
  continuing  INT,
  UNIQUE(geo_unit_id, year, age_group)
);

CREATE TABLE IF NOT EXISTS literacy (
  id           SERIAL PRIMARY KEY,
  geo_unit_id  INT REFERENCES geographic_units(id),
  year         INT,
  age_group    VARCHAR(10),
  total_10plus INT,
  literate     INT,
  illiterate   INT,
  UNIQUE(geo_unit_id, year, age_group)
);

CREATE TABLE IF NOT EXISTS employment (
  id                 SERIAL PRIMARY KEY,
  geo_unit_id        INT REFERENCES geographic_units(id),
  year               INT,
  total_15plus       INT,
  labor_force        INT,
  occupied           INT,
  unemployed         INT,
  inactive           INT,
  participation_rate NUMERIC,
  inactivity_rate    NUMERIC,
  UNIQUE(geo_unit_id, year)
);

CREATE TABLE IF NOT EXISTS economic_sectors (
  id          SERIAL PRIMARY KEY,
  geo_unit_id INT REFERENCES geographic_units(id),
  year        INT,
  sector      VARCHAR(200),
  count       INT,
  percent     NUMERIC
);

CREATE TABLE IF NOT EXISTS occupation (
  id               SERIAL PRIMARY KEY,
  geo_unit_id      INT REFERENCES geographic_units(id),
  year             INT,
  occupation_group VARCHAR(300),
  persons          INT,
  percent          NUMERIC
);

CREATE TABLE IF NOT EXISTS work_location (
  id                        SERIAL PRIMARY KEY,
  year                      INT,
  region                    VARCHAR(100),
  total_occupied            INT,
  same_locality             INT,
  other_locality_same_raion INT,
  other_raion               INT,
  same_region               INT,
  other_region              INT,
  no_fixed                  INT,
  abroad                    INT,
  UNIQUE(year, region)
);

CREATE TABLE IF NOT EXISTS birth_place (
  id                        SERIAL PRIMARY KEY,
  geo_unit_id               INT REFERENCES geographic_units(id),
  year                      INT,
  total                     INT,
  total_declared            INT,
  born_in_moldova           INT,
  born_abroad               INT,
  not_declared              INT,
  same_locality             INT,
  same_raion_diff_locality  INT,
  diff_raion_municipiu      INT,
  UNIQUE(geo_unit_id, year)
);

CREATE TABLE IF NOT EXISTS seed_log (
  id        SERIAL PRIMARY KEY,
  source    VARCHAR(200),
  seeded_at TIMESTAMP DEFAULT NOW()
);
