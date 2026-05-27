/**
 * Parse Excel RPL 2024 → JSON files in data/json/
 *
 * Usage:
 *   node scripts/parse-excel.js            ← full parse, writes all JSON
 *   node scripts/parse-excel.js --inspect  ← prints sheet names only
 */

const XLSX = require('xlsx');
const fs   = require('fs');
const path = require('path');

const EXCEL_DIR = path.join(__dirname, '../data/excel');
const OUT_DIR   = path.join(__dirname, '../data/json');

const FILES = {
  main:          'Date_finale_RPL_2024_15_07_25.xlsx',
  demografice:   'Anexa_Caracteristici_demografice_RPL2024.xlsx',
  etnoculturale: 'Anexa_Caracteristici_Etnoculturale_RPL2024.xlsx',
  economice:     'Anexe_Caracteristici_Economice_RPL2024.xlsx',
  educationale:  'Anexa_Caracteristici_Educationale_RPL_2024.xlsx',
};

const INSPECT = process.argv.includes('--inspect');

const wbs = {};
for (const [key, file] of Object.entries(FILES)) {
  const p = path.join(EXCEL_DIR, file);
  if (!fs.existsSync(p)) { console.warn(`[WARN] File not found: ${file}`); continue; }
  wbs[key] = XLSX.readFile(p);
}

if (INSPECT) {
  for (const [key, wb] of Object.entries(wbs)) {
    console.log(`\n=== ${FILES[key]} ===`);
    wb.SheetNames.forEach((s, i) => console.log(`  [${i}] "${s}"`));
  }
  process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

// ── Helpers ───────────────────────────────────────────────────────────────────

function rawRows(wbKey, sheetName) {
  const wb = wbs[wbKey];
  if (!wb) return [];
  const ws = wb.Sheets[sheetName];
  if (!ws) { console.warn(`  [WARN] Sheet "${sheetName}" not found in ${wbKey}`); return []; }
  return XLSX.utils.sheet_to_json(ws, { header: 1, defval: null });
}

function writeJson(filename, data) {
  const out = path.join(OUT_DIR, filename);
  fs.writeFileSync(out, JSON.stringify(data, null, 2), 'utf8');
  console.log(`  ✓ ${filename} (${data.length} records)`);
}

function toInt(v)   { const n = parseInt(v, 10);  return isNaN(n) ? null : n; }
function toFloat(v) { const n = parseFloat(v);    return isNaN(n) ? null : n; }
function str(v)     { return v == null ? null : String(v).trim(); }
function round2(v)  { return v == null ? null : Math.round(v * 100) / 100; }

function normCuatm(v) {
  if (v == null) return null;
  const s = String(v).trim().replace(/\.0$/, '');
  if (!/^\d+$/.test(s)) return null;
  return s.padStart(7, '0');
}

function yearFromDateStr(s) {
  if (!s) return null;
  const m = String(s).match(/\d{4}/);
  return m ? parseInt(m[0], 10) : null;
}

function normName(name) {
  return String(name).trim()
    .replace(/^Raionul\s+/i, '')
    .replace(/^Municipiul\s+/i, '')
    .replace(/^Mun\.\s+/i, '')
    .replace(/[şŞ]/g, 's').replace(/[șȘ]/g, 's')
    .replace(/[ţŢ]/g, 't').replace(/[țȚ]/g, 't')
    .replace(/[ăĂ]/g, 'a').replace(/[âÂ]/g, 'a')
    .replace(/[îÎ]/g, 'i')
    .toLowerCase();
}

const NATIONAL_CUATM = '0000000';

// ── 1. Population history ─────────────────────────────────────────────────────
function parsePopulationHistory() {
  console.log('\n[1] population-history');

  const t4rows = rawRows('main', 'T4');
  const t4nat  = t4rows.find(r => /total republica/i.test(str(r[0])));
  const mfByYear = {
    2024: { male: t4nat ? toInt(t4nat[2]) : null, female: t4nat ? toInt(t4nat[3]) : null },
    2014: { male: t4nat ? Math.round(toFloat(t4nat[5])) : null,
            female: t4nat ? Math.round(toFloat(t4nat[6])) : null },
  };

  const rows = rawRows('main', 'T2');
  const result = [];
  const dateMap = {
    1959: '1959-01-15', 1970: '1970-01-15', 1979: '1979-01-17',
    1989: '1989-01-12', 2004: '2004-10-05', 2014: '2014-05-12', 2024: '2024-04-08',
  };

  for (const row of rows) {
    const year = yearFromDateStr(str(row[0]));
    if (!year || year < 1900) continue;
    const totalMii = toFloat(row[3]);
    if (totalMii == null) continue;
    result.push({
      census_year: year,
      census_date: dateMap[year] || null,
      total:   Math.round(totalMii * 1000),
      urban:   toFloat(row[4]) != null ? Math.round(toFloat(row[4]) * 1000) : null,
      rural:   toFloat(row[5]) != null ? Math.round(toFloat(row[5]) * 1000) : null,
      density: toFloat(row[8]),
      male:    mfByYear[year]?.male   ?? null,
      female:  mfByYear[year]?.female ?? null,
    });
  }

  writeJson('population-history.json', result);
}

// ── 2. Geographic units ───────────────────────────────────────────────────────
function parseGeographicUnits() {
  console.log('\n[2] geographic-units');

  const raionInfo = {};
  for (const row of rawRows('main', 'T8')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    raionInfo[cuatm] = { area: toFloat(row[2]) };
  }

  const units = [];
  const seen  = new Set();

  units.push({ cuatm: NATIONAL_CUATM, name: 'Republica Moldova', type: 'national', parent_cuatm: null });
  seen.add(NATIONAL_CUATM);

  for (const row of rawRows('main', 'T11')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm || seen.has(cuatm)) continue;
    seen.add(cuatm);

    const rawName = str(row[1]);
    if (!rawName) continue;

    const name = rawName.replace(/\r?\n.*$/, '').trim().replace(/[,;]+$/, '').trim();
    const isRaion = cuatm.endsWith('00000');
    let type;
    if (isRaion) {
      type = /mun\./i.test(name) ? 'municipiu' : 'raion';
    } else {
      type = /^or\.|^mun\./i.test(name) ? 'oras' : 'localitate';
    }
    const parentCuatm = isRaion ? null : (cuatm.slice(0, 2) + '00000');

    units.push({ cuatm, name, type, parent_cuatm: parentCuatm, area_km2: raionInfo[cuatm]?.area ?? null });
  }

  writeJson('geographic-units.json', units);
  return units;
}

// ── 3. Population stats ───────────────────────────────────────────────────────
function parsePopulationStats(geoUnits) {
  console.log('\n[3] population-stats');

  const nameToCuatm = {};
  for (const u of geoUnits) {
    if (u.type === 'raion' || u.type === 'municipiu') {
      nameToCuatm[normName(u.name)] = u.cuatm;
    }
  }

  const statsByCuatm = {};
  for (const row of rawRows('main', 'T11')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    const total = toInt(row[2]);
    if (total == null) continue;
    statsByCuatm[cuatm] = { total, male: toInt(row[3]), female: toInt(row[5]) };
  }

  const densityByCuatm = {};
  for (const row of rawRows('main', 'T8')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    densityByCuatm[cuatm] = { d2024: toFloat(row[3]), d2014: toFloat(row[4]) };
  }

  const urbanRuralByCuatm = {};
  let dataStarted = false;
  for (const row of rawRows('main', 'T6')) {
    const name = str(row[0]);
    if (!name || !name.trim()) continue;
    if (!dataStarted) {
      if (/total republica|total$/i.test(name)) dataStarted = true;
      else continue;
    }
    if (/^(nord|centru|sud)/i.test(name.trim())) continue;
    const cuatm = nameToCuatm[normName(name)];
    if (!cuatm) continue;
    urbanRuralByCuatm[cuatm] = {
      total2024: toInt(row[1]),  urban2024: toInt(row[2]),  rural2024: toInt(row[4]),
      total2014: toFloat(row[6]) != null ? Math.round(toFloat(row[6])) : null,
      urban2014: toFloat(row[7]) != null ? Math.round(toFloat(row[7])) : null,
      rural2014: toFloat(row[9]) != null ? Math.round(toFloat(row[9])) : null,
    };
  }

  const mfByCuatm = {};
  for (const row of rawRows('main', 'T7')) {
    const name = str(row[0]);
    if (!name || /^(total|nord|centru|sud)/i.test(name.trim())) continue;
    const cuatm = nameToCuatm[normName(name)];
    if (!cuatm) continue;
    mfByCuatm[cuatm] = {
      male2024: toInt(row[2]),   female2024: toInt(row[4]),
      male2014: row[7] != null ? Math.round(toFloat(row[7])) : null,
      female2014: row[9] != null ? Math.round(toFloat(row[9])) : null,
    };
  }

  const result = [];

  for (const [cuatm, sex] of Object.entries(statsByCuatm)) {
    const ur   = urbanRuralByCuatm[cuatm];
    const dens = densityByCuatm[cuatm];
    result.push({
      cuatm, year: 2024,
      total:   sex.total,
      urban:   ur?.urban2024 ?? null,
      rural:   ur?.rural2024 ?? null,
      male:    sex.male,
      female:  sex.female,
      density: dens?.d2024 ?? null,
    });
  }

  for (const [cuatm, ur] of Object.entries(urbanRuralByCuatm)) {
    if (!ur.total2014) continue;
    const mf = mfByCuatm[cuatm] || {};
    result.push({
      cuatm, year: 2014,
      total: ur.total2014, urban: ur.urban2014, rural: ur.rural2014,
      male: mf.male2014 ?? null, female: mf.female2014 ?? null,
      density: densityByCuatm[cuatm]?.d2014 ?? null,
    });
  }

  const historicalYears = [
    { year: 1959, col: 1 }, { year: 1970, col: 2 }, { year: 1979, col: 3 },
    { year: 1989, col: 4 }, { year: 2004, col: 5 },
  ];
  for (const row of rawRows('main', 'T5')) {
    const name = str(row[0]);
    if (!name || /^(total|nord|centru|sud|regiuni|datele|populat)/i.test(name.trim())) continue;
    const cuatm = nameToCuatm[normName(name)];
    if (!cuatm) continue;
    for (const { year, col } of historicalYears) {
      const total = toInt(row[col]);
      if (total == null) continue;
      result.push({ cuatm, year, total, urban: null, rural: null, male: null, female: null, density: null });
    }
  }

  writeJson('population-stats.json', result);
}

// ── 4. Age distribution ───────────────────────────────────────────────────────
function parseAgeDistribution() {
  console.log('\n[4] age-distribution');

  const AGE_GROUPS = ['0-4','5-9','10-14','15-19','20-24','25-29','30-34',
                      '35-39','40-44','45-49','50-54','55-59','60-64',
                      '65-69','70-74','75-79','80+'];

  const result = [];

  for (const row of rawRows('demografice', '2.3')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    for (let i = 0; i < AGE_GROUPS.length; i++) {
      const total = toInt(row[3 + i]);
      if (total == null) continue;
      result.push({ cuatm, year: 2024, age_group: AGE_GROUPS[i], total, male: null, female: null, urban: null, rural: null });
    }
  }

  for (const row of rawRows('demografice', '2.4')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    const cats = [
      { age_group: 'sub_apt',   col: 3 },
      { age_group: 'apt',       col: 4 },
      { age_group: 'peste_apt', col: 5 },
    ];
    for (const { age_group, col } of cats) {
      const total = toInt(row[col]);
      if (total == null) continue;
      result.push({ cuatm, year: 2024, age_group, total, male: null, female: null, urban: null, rural: null });
    }
  }

  writeJson('age-distribution.json', result);
}

// ── 5. Marital status ─────────────────────────────────────────────────────────
function parseMaritalStatus() {
  console.log('\n[5] marital-status');

  const rows = rawRows('demografice', '2.10');
  const sections = { total: {}, male: {}, female: {} };
  let section = 'total';

  for (const row of rows) {
    const c0 = row[0];
    const c1 = row[1];
    if (c0 == null && typeof c1 === 'string') {
      const label = c1.trim();
      if (/^Bărbați$/i.test(label)) { section = 'male'; continue; }
      if (/^Femei$/i.test(label))   { section = 'female'; continue; }
      if (/^Urban$/i.test(label) || /^Rural$/i.test(label)) { section = 'skip'; continue; }
    }
    if (typeof c0 === 'string' && /din total/i.test(c0)) continue;
    if (section === 'skip') continue;

    const cuatm = normCuatm(c0);
    if (!cuatm) continue;
    sections[section][cuatm] = {
      total_15plus:  toInt(row[2]),
      never_married: toInt(row[3]),
      married:       toInt(row[4]),
      widowed:       toInt(row[5]),
      divorced:      toInt(row[6]),
    };
  }

  const result = [];
  for (const cuatm of Object.keys(sections.total)) {
    const t = sections.total[cuatm];
    const m = sections.male[cuatm]   || {};
    const f = sections.female[cuatm] || {};
    result.push({
      cuatm, year: 2024,
      total_15plus:    t.total_15plus,
      never_married:   t.never_married,  never_married_m: m.never_married ?? null, never_married_f: f.never_married ?? null,
      married:         t.married,        married_m:       m.married       ?? null, married_f:       f.married       ?? null,
      widowed:         t.widowed,        widowed_m:       m.widowed       ?? null, widowed_f:       f.widowed       ?? null,
      divorced:        t.divorced,       divorced_m:      m.divorced      ?? null, divorced_f:      f.divorced      ?? null,
    });
  }

  writeJson('marital-status.json', result);
}

// ── 6. Birth place ────────────────────────────────────────────────────────────
function parseBirthPlace() {
  console.log('\n[6] birth-place');

  const fromCountry = {};
  for (const row of rawRows('demografice', '2.7')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    const total          = toInt(row[2]);
    const total_declared = toInt(row[3]);
    const born_in_moldova = toInt(row[4]);
    const born_abroad     = toInt(row[5]);
    if (total == null) continue;
    fromCountry[cuatm] = {
      total, total_declared,
      born_in_moldova, born_abroad,
      not_declared: total_declared != null ? total - total_declared : null,
    };
  }

  const fromLocality = {};
  let skip28 = false;
  for (const row of rawRows('demografice', '2.8')) {
    const c0 = row[0];
    if (typeof c0 === 'string' && /din total/i.test(c0)) { skip28 = true; break; }
    const cuatm = normCuatm(c0);
    if (!cuatm || skip28) continue;
    fromLocality[cuatm] = {
      same_locality:            toInt(row[4]),
      same_raion_diff_locality: toInt(row[5]),
      diff_raion_municipiu:     toInt(row[6]),
    };
  }

  const result = [];
  for (const cuatm of Object.keys(fromCountry)) {
    const c = fromCountry[cuatm];
    const l = fromLocality[cuatm] || {};
    result.push({
      cuatm, year: 2024,
      total:                    c.total,
      total_declared:           c.total_declared,
      born_in_moldova:          c.born_in_moldova,
      born_abroad:              c.born_abroad,
      not_declared:             c.not_declared,
      same_locality:            l.same_locality            ?? null,
      same_raion_diff_locality: l.same_raion_diff_locality ?? null,
      diff_raion_municipiu:     l.diff_raion_municipiu     ?? null,
    });
  }

  writeJson('birth-place.json', result);
}

// ── 7. Ethnicity: raion (5.4) + national (5.1) + localities (5.6) ─────────────
function parseEthnicity() {
  console.log('\n[7] ethnicity');

  const ETHNICITIES = [
    { col: 3, name: 'Moldoveni' },
    { col: 4, name: 'Români' },
    { col: 5, name: 'Ucraineni' },
    { col: 6, name: 'Ruși' },
    { col: 7, name: 'Găgăuzi' },
    { col: 8, name: 'Bulgari' },
    { col: 9, name: 'Romi/Țigani' },
    { col: 10, name: 'Alte etnii' },
    { col: 11, name: 'Nedeclarată' },
  ];

  const result = [];
  const seen = new Set();

  function addRow(cuatm, year, ethName, count, percent = null) {
    if (!cuatm || count == null || count === 0) return;
    const key = `${cuatm}|${year}|${ethName}`;
    if (seen.has(key)) return;
    seen.add(key);
    result.push({ cuatm, year, ethnicity_name: ethName, count, percent: percent != null ? round2(percent) : null });
  }

  // 5.4: per-raion 2024 (no percent column in this sheet)
  for (const row of rawRows('etnoculturale', '5.4')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    for (const { col, name } of ETHNICITIES) addRow(cuatm, 2024, name, toInt(row[col]));
  }

  // 5.1: national 2024 + 2014 with percent față de total populație (col2 / col5)
  let inDataSection = false;
  for (const row of rawRows('etnoculturale', '5.1')) {
    const name = str(row[0]);
    if (!name) continue;
    if (!inDataSection) {
      if (name === 'Total' && toInt(row[1]) > 100000) inDataSection = true;
      else continue;
    }
    if (/din total, pe medii|urban/i.test(name)) break;
    if (name === 'Total') continue;
    const ethName = /nu au declarat/i.test(name) ? 'Nedeclarată' : name.trim();
    const c2024 = toInt(row[1]);
    const p2024 = toFloat(row[2]);
    const c2014 = toInt(row[4]);
    const p2014 = toFloat(row[5]);
    if (c2024 && c2024 > 0) addRow(NATIONAL_CUATM, 2024, ethName, c2024, p2024);
    if (c2014 && c2014 > 0) addRow(NATIONAL_CUATM, 2014, ethName, c2014, p2014);
  }

  // 5.6: all localities (oras + localitate) — raion rows deduplicated via seen set (no percent)
  for (const row of rawRows('etnoculturale', ' 5.6')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    for (const { col, name } of ETHNICITIES) addRow(cuatm, 2024, name, toInt(row[col]));
  }

  writeJson('ethnicity.json', result);
}

// ── 8. Ethnicity secondary — 5.9 (national + Mun. Chișinău) ──────────────────
function parseEthnicitySecondary() {
  console.log('\n[8] ethnicity-secondary');

  const result = [];
  let firstEth = null;

  for (const row of rawRows('etnoculturale', '5.9')) {
    const c0 = row[0];
    const c1 = row[1];

    if (c0 !== null && c0 !== undefined) firstEth = (str(c0) || '');
    if (!firstEth || firstEth === 'Total') continue;

    const secondEth = str(c1) || '';
    if (!secondEth) continue;

    const natPersons = Math.round(toFloat(row[2]) || 0);
    const natPct     = toFloat(row[3]);
    const chPersons  = Math.round(toFloat(row[4]) || 0);
    const chPct      = toFloat(row[5]);

    if (natPersons > 0) {
      result.push({ cuatm: NATIONAL_CUATM, year: 2024,
        first_ethnicity: firstEth, second_ethnicity: secondEth,
        persons: natPersons, percent: round2(natPct) });
    }
    if (chPersons > 0) {
      result.push({ cuatm: '0100000', year: 2024,
        first_ethnicity: firstEth, second_ethnicity: secondEth,
        persons: chPersons, percent: round2(chPct) });
    }
  }

  writeJson('ethnicity-secondary.json', result);
}

// ── 9. Language: mother (5.13+5.15) + spoken (5.20+5.22) + known (5.24) ──────
function parseLanguage() {
  console.log('\n[9] language');

  // Cols 3,6-12 in 5.13/5.20/5.24 (raion sheets, CUATM at col0)
  const LANGS_RAION = [
    { col: 3,  name: 'Moldovenească/Română' },
    { col: 6,  name: 'Ucraineană' },
    { col: 7,  name: 'Rusă' },
    { col: 8,  name: 'Găgăuză' },
    { col: 9,  name: 'Bulgară' },
    { col: 10, name: 'Romani' },
    { col: 11, name: 'Altă limbă' },
    { col: 12, name: 'Nedeclarată' },
  ];

  // Cols 4,7-13 in 5.15 (locality sheet, CUATM at col1, offset +1)
  const LANGS_LOC_MOTHER = [
    { col: 4,  name: 'Moldovenească/Română' },
    { col: 7,  name: 'Ucraineană' },
    { col: 8,  name: 'Rusă' },
    { col: 9,  name: 'Găgăuză' },
    { col: 10, name: 'Bulgară' },
    { col: 11, name: 'Romani' },
    { col: 12, name: 'Altă limbă' },
    { col: 13, name: 'Nedeclarată' },
  ];

  // 5.24 other languages — no Nedeclarată column
  const LANGS_KNOWN = [
    { col: 3,  name: 'Moldovenească/Română' },
    { col: 6,  name: 'Ucraineană' },
    { col: 7,  name: 'Rusă' },
    { col: 8,  name: 'Găgăuză' },
    { col: 9,  name: 'Bulgară' },
    { col: 10, name: 'Romani' },
    { col: 11, name: 'Altă limbă' },
  ];

  const result = [];
  const seen = new Set();

  function addRow(cuatm, year, type, language, total) {
    if (!cuatm || total == null || total === 0) return;
    const key = `${cuatm}|${year}|${type}|${language}`;
    if (seen.has(key)) return;
    seen.add(key);
    result.push({ cuatm, year, type, language, total });
  }

  function isNationalRow(row, cuatmCol, nameCol, totalCol) {
    return normCuatm(row[cuatmCol]) == null
      && (str(row[nameCol]) || '') === 'Total'
      && toInt(row[totalCol]) > 100000;
  }

  // 5.13: mother tongue by raion + national row
  for (const row of rawRows('etnoculturale', '5.13')) {
    let cuatm = normCuatm(row[0]);
    if (!cuatm) {
      if (isNationalRow(row, 0, 1, 2)) cuatm = NATIONAL_CUATM;
      else continue;
    }
    for (const { col, name } of LANGS_RAION) addRow(cuatm, 2024, 'mother', name, toInt(row[col]));
  }

  // 5.15: mother tongue by locality (CUATM at col1, data at cols 4+)
  for (const row of rawRows('etnoculturale', '5.15')) {
    const cuatm = normCuatm(row[1]);
    if (!cuatm) continue;
    for (const { col, name } of LANGS_LOC_MOTHER) addRow(cuatm, 2024, 'mother', name, toInt(row[col]));
  }

  // 5.20: spoken language by raion + national row
  for (const row of rawRows('etnoculturale', '5.20')) {
    let cuatm = normCuatm(row[0]);
    if (!cuatm) {
      if (isNationalRow(row, 0, 1, 2)) cuatm = NATIONAL_CUATM;
      else continue;
    }
    for (const { col, name } of LANGS_RAION) addRow(cuatm, 2024, 'spoken', name, toInt(row[col]));
  }

  // 5.22: spoken language by locality (CUATM at col0, same offsets as 5.20)
  for (const row of rawRows('etnoculturale', '5.22')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    for (const { col, name } of LANGS_RAION) addRow(cuatm, 2024, 'spoken', name, toInt(row[col]));
  }

  // 5.24: other known languages by raion + national
  for (const row of rawRows('etnoculturale', '5.24')) {
    let cuatm = normCuatm(row[0]);
    if (!cuatm) {
      if (isNationalRow(row, 0, 1, 2)) cuatm = NATIONAL_CUATM;
      else continue;
    }
    for (const { col, name } of LANGS_KNOWN) addRow(cuatm, 2024, 'known', name, toInt(row[col]));
  }

  writeJson('language.json', result);
}

// ── 10. Religion: raion+national (5.29) + localities (5.31) ──────────────────
function parseReligion() {
  console.log('\n[10] religion');

  const RELIGIONS = [
    { col: 3,  name: 'Ortodoxă' },
    { col: 4,  name: 'Baptistă' },
    { col: 5,  name: 'Martorii lui Iehova' },
    { col: 6,  name: 'Penticostală' },
    { col: 7,  name: 'Adventistă' },
    { col: 8,  name: 'Creștină după Evanghelie' },
    { col: 9,  name: 'Staroveri' },
    { col: 10, name: 'Islam' },
    { col: 11, name: 'Catolică' },
    { col: 12, name: 'Alte religii' },
    { col: 13, name: 'Liber cugetător' },
    { col: 14, name: 'Agnostic' },
    { col: 15, name: 'Ateu' },
    { col: 16, name: 'Fără religie' },
    { col: 17, name: 'Nedeclarată' },
  ];

  const result = [];
  const seen = new Set();

  function addRow(cuatm, year, relName, count) {
    if (!cuatm || count == null || count === 0) return;
    const key = `${cuatm}|${year}|${relName}`;
    if (seen.has(key)) return;
    seen.add(key);
    result.push({ cuatm, year, religion_name: relName, count });
  }

  // 5.29: raion level + national row
  for (const row of rawRows('etnoculturale', '5.29')) {
    let cuatm = normCuatm(row[0]);
    if (!cuatm) {
      if ((str(row[1]) || '') === 'Total' && toInt(row[2]) > 100000) cuatm = NATIONAL_CUATM;
      else continue;
    }
    for (const { col, name } of RELIGIONS) addRow(cuatm, 2024, name, toInt(row[col]));
  }

  // 5.31: locality level (raion rows deduplicated via seen set)
  for (const row of rawRows('etnoculturale', '5.31')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    for (const { col, name } of RELIGIONS) addRow(cuatm, 2024, name, toInt(row[col]));
  }

  writeJson('religion.json', result);
}

// ── 11. Education: national 2024+2014 (4.1) + raion 2024 (4.8) ───────────────
function parseEducation(geoUnits) {
  console.log('\n[11] education');

  const LEVEL_NAMES = [
    'Fără școală',
    'Primar',
    'Gimnazial',
    'Liceal',
    'Profesional tehnic secundar',
    'Profesional tehnic postsecundar',
    'Superior',
    'Doctorat',
  ];

  const result = [];

  // National from 4.1 (2024 + 2014, with M/F/urban/rural)
  const byYear = {};
  let currentYear = null;

  for (const row of rawRows('educationale', '4.1')) {
    const c0 = row[0];
    // Year indicator rows: 2024 or 2014 as numeric in col0
    if (typeof c0 === 'number' && (c0 === 2024 || c0 === 2014)) {
      currentYear = c0;
      if (!byYear[currentYear]) byYear[currentYear] = {};
      continue;
    }
    if (!currentYear) continue;

    const label = (str(c0) || '');
    const total10plus = toInt(row[1]);
    if (!total10plus || total10plus < 100000) continue;

    // 8 levels at cols 2-9
    const counts = LEVEL_NAMES.map((_, i) => toInt(row[2 + i]));

    if (label === 'Total')   byYear[currentYear].total    = { total10plus, counts };
    if (label === 'Masculin') byYear[currentYear].male    = { counts };
    if (label === 'Feminin')  byYear[currentYear].female  = { counts };
    if (label === 'Urban')    byYear[currentYear].urban   = { counts };
    if (label === 'Rural')    byYear[currentYear].rural   = { counts };
  }

  for (const [ys, data] of Object.entries(byYear)) {
    if (!data.total) continue;
    const year = parseInt(ys);
    const { total10plus, counts } = data.total;

    for (let i = 0; i < LEVEL_NAMES.length; i++) {
      const total = counts[i];
      if (total == null) continue;
      result.push({
        cuatm: NATIONAL_CUATM, year,
        level: LEVEL_NAMES[i],
        total,
        percent: total10plus > 0 ? round2(total / total10plus * 100) : null,
        male:   data.male?.counts[i]   ?? null,
        female: data.female?.counts[i] ?? null,
        urban:  data.urban?.counts[i]  ?? null,
        rural:  data.rural?.counts[i]  ?? null,
      });
    }
  }

  // Raion from 4.8 (no Doctorat col, 7 levels only)
  const LEVEL_NAMES_48 = LEVEL_NAMES.slice(0, 7);
  const nameToCuatm = {};
  for (const u of geoUnits) {
    if (u.type === 'raion' || u.type === 'municipiu') {
      nameToCuatm[normName(u.name)] = u.cuatm;
    }
  }

  for (const row of rawRows('educationale', '4.8')) {
    const label = (str(row[0]) || '');
    if (!label) continue;
    if (/^(nord|centru|sud|uta|gagauz|inclusi)/i.test(label)) continue;

    let cuatm;
    if (label === 'Total') cuatm = NATIONAL_CUATM;
    else cuatm = nameToCuatm[normName(label)];
    if (!cuatm || cuatm === NATIONAL_CUATM) continue; // national already done from 4.1

    const total10plus = toInt(row[1]);
    if (!total10plus || total10plus < 1000) continue;

    for (let i = 0; i < LEVEL_NAMES_48.length; i++) {
      const total = toInt(row[2 + i]);
      if (total == null) continue;
      result.push({
        cuatm, year: 2024,
        level: LEVEL_NAMES_48[i],
        total,
        percent: total10plus > 0 ? round2(total / total10plus * 100) : null,
        male: null, female: null, urban: null, rural: null,
      });
    }
  }

  writeJson('education.json', result);
}

// ── 12. Continuing education: 4.11 (national + raion) ────────────────────────
function parseContinuingEducation(geoUnits) {
  console.log('\n[12] continuing-education');

  const nameToCuatm = {};
  for (const u of geoUnits) {
    if (u.type === 'raion' || u.type === 'municipiu') {
      nameToCuatm[normName(u.name)] = u.cuatm;
    }
  }

  const result = [];
  const AGE_GROUPS = ['total', '7-10', '11-15', '16-18', '19-23', '24+'];

  for (const row of rawRows('educationale', '4.11')) {
    const label = (str(row[0]) || '');
    if (!label) continue;
    if (/^(urban|rural)/i.test(label)) continue;
    if (/^(nord|centru|sud|uta|gagauz)/i.test(label)) continue;

    let cuatm;
    if (label === 'Total') cuatm = NATIONAL_CUATM;
    else cuatm = nameToCuatm[normName(label)];
    if (!cuatm) continue;

    const total7plus  = toInt(row[1]);
    const contTotal   = toInt(row[2]);
    const cont7_10    = toInt(row[4]);
    const cont11_15   = toInt(row[6]);
    const cont16_18   = toInt(row[8]);
    const cont19_23   = toInt(row[10]);
    const total24     = toInt(row[11]);
    let cont24        = toInt(row[12]);
    if (cont24 == null && contTotal != null) {
      cont24 = contTotal - (cont7_10||0) - (cont11_15||0) - (cont16_18||0) - (cont19_23||0);
      if (cont24 < 0) cont24 = null;
    }

    const totals = {
      total: total7plus,
      '7-10':  toInt(row[3]),
      '11-15': toInt(row[5]),
      '16-18': toInt(row[7]),
      '19-23': toInt(row[9]),
      '24+':   total24,
    };
    const conts = {
      total: contTotal,
      '7-10':  cont7_10,
      '11-15': cont11_15,
      '16-18': cont16_18,
      '19-23': cont19_23,
      '24+':   cont24,
    };

    for (const ag of AGE_GROUPS) {
      result.push({ cuatm, year: 2024, age_group: ag, total: totals[ag], continuing: conts[ag] });
    }
  }

  writeJson('continuing-education.json', result);
}

// ── 13. Literacy: 4.13 (national, by age group) ───────────────────────────────
function parseLiteracy() {
  console.log('\n[13] literacy');

  const result = [];

  for (const row of rawRows('educationale', '4.13')) {
    const label = (str(row[0]) || '');
    if (!label) continue;
    if (/^(din total|masculin|feminin|urban|rural|1 |2 )/i.test(label)) break;

    const total = toInt(row[1]);
    if (!total || total < 100) continue;

    const literate   = toInt(row[2]);
    const illiterate = toInt(row[3]);
    const ageGroup   = label === 'Total ' || label === 'Total' ? 'total' : label;

    result.push({
      cuatm: NATIONAL_CUATM, year: 2024,
      age_group: ageGroup,
      total_10plus: total,
      literate,
      illiterate,
    });
  }

  writeJson('literacy.json', result);
}

// ── 14. Employment: national (7.1) + raion (7.7) ─────────────────────────────
function parseEmployment() {
  console.log('\n[14] employment');

  const result = [];

  // National from 7.1 (full breakdown: occupied + unemployed + inactive)
  for (const row of rawRows('economice', '7.1')) {
    const label = (str(row[0]) || '');
    if (label !== 'Total') continue;
    const total = toInt(row[1]);
    if (!total || total < 100000) continue;
    result.push({
      cuatm:              NATIONAL_CUATM,
      year:               2024,
      total_15plus:       total,
      labor_force:        toInt(row[2]),
      occupied:           toInt(row[3]),
      unemployed:         toInt(row[4]),
      inactive:           toInt(row[5]),
      participation_rate: toFloat(row[6]),
      inactivity_rate:    toFloat(row[9]),
    });
    break;
  }

  // Raion from 7.7 (no occupied/unemployed breakdown at this level)
  for (const row of rawRows('economice', '7.7')) {
    const cuatm = normCuatm(row[0]);
    if (!cuatm) continue;
    result.push({
      cuatm,
      year:               2024,
      total_15plus:       toInt(row[2]),
      labor_force:        toInt(row[3]),
      occupied:           null,
      unemployed:         null,
      inactive:           toInt(row[4]),
      participation_rate: toFloat(row[5]),
      inactivity_rate:    toFloat(row[6]),
    });
  }

  writeJson('employment.json', result);
}

// ── 15. Economic sectors: raion+national (7.15) with percent ─────────────────
function parseEconomicSectors() {
  console.log('\n[15] economic-sectors');

  const SECTORS = [
    { col: 3, name: 'Agricultură, silvicultură și pescuit' },
    { col: 4, name: 'Industrie' },
    { col: 5, name: 'Construcții' },
    { col: 6, name: 'Comerț și alimentație publică' },
    { col: 7, name: 'Transport, depozitare, IT și comunicații' },
    { col: 8, name: 'Administrație, educație și sănătate' },
    { col: 9, name: 'Alte activități' },
  ];

  const result = [];

  for (const row of rawRows('economice', '7.15 ')) {
    let cuatm = normCuatm(row[0]);
    if (!cuatm) {
      if ((str(row[1]) || '') === 'Total' && toInt(row[2]) > 100000) cuatm = NATIONAL_CUATM;
      else continue;
    }
    const totalOccupied = toInt(row[2]);
    for (const { col, name } of SECTORS) {
      const count = toInt(row[col]);
      if (count == null || count === 0) continue;
      const percent = totalOccupied > 0 ? round2(count / totalOccupied * 100) : null;
      result.push({ cuatm, year: 2024, sector: name, count, percent });
    }
  }

  writeJson('economic-sectors.json', result);
}

// ── 16. Occupation: raion+national (7.17 persons + 7.18 percent) ─────────────
function parseOccupation(geoUnits) {
  console.log('\n[16] occupation');

  const OCC_NAMES = [
    'Legislatori și conducători',
    'Specialiști în diverse domenii',
    'Tehnicieni și specialiști nivel mediu',
    'Funcționari administrativi',
    'Lucrători servicii și comerț',
    'Lucrători calificați agricultură',
    'Muncitori calificați și asimilați',
    'Alte categorii de ocupații',
    'Muncitori necalificați',
  ];

  function extractRow(row) {
    let cuatm = normCuatm(row[0]);
    if (!cuatm) {
      if ((str(row[1]) || '') === 'Total' && toInt(row[2]) > 100000) cuatm = NATIONAL_CUATM;
      else return null;
    }
    return cuatm;
  }

  const personsByCuatm = {};
  for (const row of rawRows('economice', '7.17')) {
    const cuatm = extractRow(row);
    if (!cuatm) continue;
    personsByCuatm[cuatm] = OCC_NAMES.map((_, i) => toInt(row[3 + i]));
  }

  const pctByCuatm = {};
  for (const row of rawRows('economice', '7.18')) {
    const cuatm = extractRow(row);
    if (!cuatm) continue;
    pctByCuatm[cuatm] = OCC_NAMES.map((_, i) => toFloat(row[3 + i]));
  }

  const result = [];
  for (const cuatm of Object.keys(personsByCuatm)) {
    const persons = personsByCuatm[cuatm];
    const pcts    = pctByCuatm[cuatm] || [];
    for (let i = 0; i < OCC_NAMES.length; i++) {
      if (persons[i] == null) continue;
      result.push({ cuatm, year: 2024, occupation_group: OCC_NAMES[i], persons: persons[i], percent: pcts[i] ?? null });
    }
  }

  writeJson('occupation.json', result);
}

// ── 17. Work location: national (7.22 Total row) + regions (7.26) ─────────────
function parseWorkLocation() {
  console.log('\n[17] work-location');

  const result = [];

  // National from 7.22 — only the "Total" row (all age groups combined)
  for (const row of rawRows('economice', '7.22')) {
    const label = (str(row[0]) || '');
    if (label !== 'Total') continue;
    const total = toInt(row[1]);
    if (!total || total < 100000) continue;
    result.push({
      year: 2024, region: 'national',
      total_occupied:            total,
      same_locality:             toInt(row[2]),
      other_locality_same_raion: toInt(row[3]),
      other_raion:               toInt(row[4]),
      same_region:               null,
      other_region:              null,
      no_fixed:                  toInt(row[5]),
      abroad:                    toInt(row[6]),
    });
    break;
  }

  // Development regions from 7.26
  const KNOWN_REGIONS = new Set(['Mun. Chișinău', 'Nord', 'Centru', 'Sud', 'UTA Gagauzia']);

  for (const row of rawRows('economice', '7.26')) {
    const label = (str(row[0]) || '');
    if (!KNOWN_REGIONS.has(label)) continue;

    const total = Math.round(toFloat(row[1]) || 0);
    if (!total) continue;

    result.push({
      year: 2024, region: label,
      total_occupied:            total,
      same_locality:             null,
      other_locality_same_raion: null,
      other_raion:               null,
      same_region:               Math.round(toFloat(row[2]) || 0),
      other_region:              Math.round(toFloat(row[3]) || 0),
      no_fixed:                  Math.round(toFloat(row[10]) || 0),
      abroad:                    Math.round(toFloat(row[11]) || 0),
    });
  }

  writeJson('work-location.json', result);
}

// ── Main ──────────────────────────────────────────────────────────────────────
console.log('\nLoaded workbooks:');
for (const [k, v] of Object.entries(wbs)) console.log(`  ${k}: ${v.SheetNames.length} sheets`);
console.log('\n--- Parsing ---');

parsePopulationHistory();
const geoUnits = parseGeographicUnits();
parsePopulationStats(geoUnits);
parseAgeDistribution();
parseMaritalStatus();
parseBirthPlace();
parseEthnicity();
parseEthnicitySecondary();
parseLanguage();
parseReligion();
parseEducation(geoUnits);
parseContinuingEducation(geoUnits);
parseLiteracy();
parseEmployment();
parseEconomicSectors();
parseOccupation(geoUnits);
parseWorkLocation();

console.log(`\nJSON written to: ${OUT_DIR}\n`);
