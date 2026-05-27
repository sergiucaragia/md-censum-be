const fs   = require('fs');
const path = require('path');
const { pool } = require('./db');

const JSON_DIR = path.join(__dirname, '../data/json');
const SOURCE   = 'RPL2024v6';

async function seedIfEmpty() {
  const { rows } = await pool.query(
    "SELECT COUNT(*) FROM seed_log WHERE source = $1", [SOURCE]
  );
  if (parseInt(rows[0].count, 10) > 0) {
    console.log('Seed already done — skip.');
    return;
  }

  console.log('Starting seed...');

  await seedGeographicUnits();
  await seedPopulationHistory();
  await seedPopulationStats();
  await seedAgeDistribution();
  await seedMaritalStatus();
  await seedEthnicity();
  await seedEthnicitySecondary();
  await seedReligion();
  await seedLanguage();
  await seedEducation();
  await seedContinuingEducation();
  await seedLiteracy();
  await seedEmployment();
  await seedEconomicSectors();
  await seedOccupation();
  await seedWorkLocation();
  await seedBirthPlace();

  await pool.query("INSERT INTO seed_log (source) VALUES ($1)", [SOURCE]);
  console.log('Seed complete.');
}

function readJson(filename) {
  const p = path.join(JSON_DIR, filename);
  if (!fs.existsSync(p)) { console.warn(`  [WARN] ${filename} not found`); return []; }
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

async function seedGeographicUnits() {
  const rows = readJson('geographic-units.json');
  if (!rows.length) return;

  const byType = ['national', 'regiune', 'raion', 'municipiu', 'oras', 'localitate'];
  const cache  = {};

  for (const type of byType) {
    const subset = rows.filter(r => r.type === type);
    for (const r of subset) {
      const parentId = r.parent_cuatm ? cache[r.parent_cuatm] : null;
      const { rows: ins } = await pool.query(
        `INSERT INTO geographic_units (cuatm, name, type, parent_id, area_km2)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (cuatm) DO UPDATE SET name = EXCLUDED.name, area_km2 = EXCLUDED.area_km2
         RETURNING id`,
        [r.cuatm, r.name, r.type, parentId, r.area_km2 ?? null]
      );
      cache[r.cuatm] = ins[0].id;
    }
  }
  console.log(`  ✓ geographic_units (${rows.length} rows)`);
}

async function seedPopulationHistory() {
  const rows = readJson('population-history.json');
  for (const r of rows) {
    await pool.query(
      `INSERT INTO population_history (census_year, census_date, total, urban, rural, density, male, female)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       ON CONFLICT DO NOTHING`,
      [r.census_year, r.census_date, r.total, r.urban, r.rural, r.density, r.male ?? null, r.female ?? null]
    );
  }
  console.log(`  ✓ population_history (${rows.length} rows)`);
}

async function resolveGeoId(cuatm) {
  if (!cuatm) return null;
  const { rows } = await pool.query('SELECT id FROM geographic_units WHERE cuatm = $1', [cuatm]);
  return rows[0]?.id ?? null;
}

async function seedBatch(tableName, jsonFile, mapper) {
  const rows = readJson(jsonFile);
  let ok = 0;
  for (const r of rows) {
    try {
      await mapper(r);
      ok++;
    } catch { /* on conflict skip */ }
  }
  console.log(`  ✓ ${tableName} (${ok}/${rows.length})`);
}

async function seedPopulationStats() {
  await seedBatch('population_stats', 'population-stats.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO population_stats (geo_unit_id,year,total,urban,rural,male,female,density)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (geo_unit_id,year) DO NOTHING`,
      [gid, r.year, r.total, r.urban, r.rural, r.male, r.female, r.density]
    );
  });
}

async function seedAgeDistribution() {
  await seedBatch('age_distribution', 'age-distribution.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO age_distribution (geo_unit_id,year,age_group,total,male,female,urban,rural)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [gid, r.year, r.age_group, r.total, r.male ?? null, r.female ?? null, r.urban ?? null, r.rural ?? null]
    );
  });
}

async function seedMaritalStatus() {
  await seedBatch('marital_status', 'marital-status.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO marital_status
         (geo_unit_id,year,total_15plus,
          never_married,never_married_m,never_married_f,
          married,married_m,married_f,
          widowed,widowed_m,widowed_f,
          divorced,divorced_m,divorced_f)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       ON CONFLICT (geo_unit_id,year) DO NOTHING`,
      [gid, r.year, r.total_15plus,
       r.never_married, r.never_married_m ?? null, r.never_married_f ?? null,
       r.married,       r.married_m       ?? null, r.married_f       ?? null,
       r.widowed,       r.widowed_m       ?? null, r.widowed_f       ?? null,
       r.divorced,      r.divorced_m      ?? null, r.divorced_f      ?? null]
    );
  });
}

async function seedEthnicity() {
  await seedBatch('ethnicity', 'ethnicity.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO ethnicity (geo_unit_id,year,ethnicity_name,count,percent)
       VALUES ($1,$2,$3,$4,$5) ON CONFLICT (geo_unit_id,year,ethnicity_name) DO NOTHING`,
      [gid, r.year, r.ethnicity_name, r.count, r.percent ?? null]
    );
  });
}

async function seedEthnicitySecondary() {
  const rows = readJson('ethnicity-secondary.json');
  let ok = 0;

  const chisinauId = await resolveGeoId('0100000');
  const nationalId = await resolveGeoId('0000000');

  for (const r of rows) {
    let gid;
    if (r.cuatm === '0000000') gid = nationalId;
    else if (r.cuatm === '0100000') gid = chisinauId;
    else gid = await resolveGeoId(r.cuatm);

    if (!gid) continue;
    try {
      await pool.query(
        `INSERT INTO ethnicity_secondary
           (geo_unit_id,year,first_ethnicity,second_ethnicity,persons,percent)
         VALUES ($1,$2,$3,$4,$5,$6)
         ON CONFLICT (geo_unit_id,year,first_ethnicity,second_ethnicity) DO NOTHING`,
        [gid, r.year, r.first_ethnicity, r.second_ethnicity, r.persons, r.percent]
      );
      ok++;
    } catch { /* skip */ }
  }
  console.log(`  ✓ ethnicity_secondary (${ok}/${rows.length})`);
}

async function seedReligion() {
  await seedBatch('religion', 'religion.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO religion (geo_unit_id,year,religion_name,count)
       VALUES ($1,$2,$3,$4) ON CONFLICT (geo_unit_id,year,religion_name) DO NOTHING`,
      [gid, r.year, r.religion_name, r.count]
    );
  });
}

async function seedLanguage() {
  await seedBatch('language_data', 'language.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO language_data (geo_unit_id,year,type,language,total,urban,rural)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       ON CONFLICT (geo_unit_id,year,type,language) DO NOTHING`,
      [gid, r.year, r.type, r.language, r.total, r.urban ?? null, r.rural ?? null]
    );
  });
}

async function seedEducation() {
  await seedBatch('education', 'education.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO education (geo_unit_id,year,level,total,percent,male,female,urban,rural)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [gid, r.year, r.level, r.total, r.percent ?? null,
       r.male ?? null, r.female ?? null, r.urban ?? null, r.rural ?? null]
    );
  });
}

async function seedContinuingEducation() {
  await seedBatch('continuing_education', 'continuing-education.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO continuing_education (geo_unit_id,year,age_group,total,continuing)
       VALUES ($1,$2,$3,$4,$5) ON CONFLICT (geo_unit_id,year,age_group) DO NOTHING`,
      [gid, r.year, r.age_group, r.total, r.continuing]
    );
  });
}

async function seedLiteracy() {
  await seedBatch('literacy', 'literacy.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO literacy (geo_unit_id,year,age_group,total_10plus,literate,illiterate)
       VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (geo_unit_id,year,age_group) DO NOTHING`,
      [gid, r.year, r.age_group, r.total_10plus, r.literate, r.illiterate]
    );
  });
}

async function seedEmployment() {
  await seedBatch('employment', 'employment.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO employment
         (geo_unit_id,year,total_15plus,labor_force,occupied,unemployed,inactive,
          participation_rate,inactivity_rate)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT (geo_unit_id,year) DO NOTHING`,
      [gid, r.year, r.total_15plus, r.labor_force,
       r.occupied ?? null, r.unemployed ?? null, r.inactive ?? null,
       r.participation_rate, r.inactivity_rate]
    );
  });
}

async function seedEconomicSectors() {
  await seedBatch('economic_sectors', 'economic-sectors.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO economic_sectors (geo_unit_id,year,sector,count,percent)
       VALUES ($1,$2,$3,$4,$5)`,
      [gid, r.year, r.sector, r.count, r.percent ?? null]
    );
  });
}

async function seedOccupation() {
  await seedBatch('occupation', 'occupation.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO occupation (geo_unit_id,year,occupation_group,persons,percent)
       VALUES ($1,$2,$3,$4,$5)`,
      [gid, r.year, r.occupation_group, r.persons, r.percent ?? null]
    );
  });
}

async function seedWorkLocation() {
  const rows = readJson('work-location.json');
  let ok = 0;
  for (const r of rows) {
    try {
      await pool.query(
        `INSERT INTO work_location
           (year,region,total_occupied,same_locality,other_locality_same_raion,
            other_raion,same_region,other_region,no_fixed,abroad)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         ON CONFLICT (year,region) DO NOTHING`,
        [r.year, r.region,
         r.total_occupied,
         r.same_locality      ?? null,
         r.other_locality_same_raion ?? null,
         r.other_raion        ?? null,
         r.same_region        ?? null,
         r.other_region       ?? null,
         r.no_fixed,
         r.abroad]
      );
      ok++;
    } catch { /* skip */ }
  }
  console.log(`  ✓ work_location (${ok}/${rows.length})`);
}

async function seedBirthPlace() {
  await seedBatch('birth_place', 'birth-place.json', async (r) => {
    const gid = await resolveGeoId(r.cuatm);
    if (!gid) return;
    await pool.query(
      `INSERT INTO birth_place
         (geo_unit_id,year,total,total_declared,born_in_moldova,born_abroad,not_declared,
          same_locality,same_raion_diff_locality,diff_raion_municipiu)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT (geo_unit_id,year) DO NOTHING`,
      [gid, r.year, r.total, r.total_declared, r.born_in_moldova, r.born_abroad, r.not_declared,
       r.same_locality ?? null, r.same_raion_diff_locality ?? null, r.diff_raion_municipiu ?? null]
    );
  });
}

module.exports = { seedIfEmpty };
