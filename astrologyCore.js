/**
 * astrologyCore.js — Comprehensive Vedic Jyotish Calculation Engine
 * 
 * Provides:
 *  - Deterministic planetary position calculation from birth data
 *  - Nakshatra, Pada, and Nakshatra Lord determination
 *  - North Indian diamond chart SVG rendering
 *  - South Indian grid chart rendering
 *  - Ashta Koota Milan (Guna Matching) with all 8 koota scores
 *  - Vimshottari Dasha period calculation
 *  - Planetary dignity assessment (exalted, debilitated, own sign, etc.)
 *  - Manglik Dosha detection
 */

// ─── CONSTANTS ───────────────────────────────────────────────

const RASHI = [
  { en: "Aries",       hi: "Mesha",      lord: "Mars",    abbr: "AR", element: "Fire",  quality: "Cardinal" },
  { en: "Taurus",      hi: "Vrishabha",  lord: "Venus",   abbr: "TA", element: "Earth", quality: "Fixed" },
  { en: "Gemini",      hi: "Mithuna",    lord: "Mercury", abbr: "GE", element: "Air",   quality: "Mutable" },
  { en: "Cancer",      hi: "Karka",      lord: "Moon",    abbr: "CN", element: "Water", quality: "Cardinal" },
  { en: "Leo",         hi: "Simha",      lord: "Sun",     abbr: "LE", element: "Fire",  quality: "Fixed" },
  { en: "Virgo",       hi: "Kanya",      lord: "Mercury", abbr: "VI", element: "Earth", quality: "Mutable" },
  { en: "Libra",       hi: "Tula",       lord: "Venus",   abbr: "LI", element: "Air",   quality: "Cardinal" },
  { en: "Scorpio",     hi: "Vrishchika", lord: "Mars",    abbr: "SC", element: "Water", quality: "Fixed" },
  { en: "Sagittarius", hi: "Dhanu",      lord: "Jupiter", abbr: "SG", element: "Fire",  quality: "Mutable" },
  { en: "Capricorn",   hi: "Makara",     lord: "Saturn",  abbr: "CP", element: "Earth", quality: "Cardinal" },
  { en: "Aquarius",    hi: "Kumbha",     lord: "Saturn",  abbr: "AQ", element: "Air",   quality: "Fixed" },
  { en: "Pisces",      hi: "Meena",      lord: "Jupiter", abbr: "PI", element: "Water", quality: "Mutable" }
];

const NAKSHATRAS = [
  { name: "Ashwini",       lord: "Ketu",    deity: "Ashwini Kumaras", dasha: 7 },
  { name: "Bharani",       lord: "Venus",   deity: "Yama",            dasha: 20 },
  { name: "Krittika",      lord: "Sun",     deity: "Agni",            dasha: 6 },
  { name: "Rohini",        lord: "Moon",    deity: "Brahma",          dasha: 10 },
  { name: "Mrigashira",    lord: "Mars",    deity: "Soma",            dasha: 7 },
  { name: "Ardra",         lord: "Rahu",    deity: "Rudra",           dasha: 18 },
  { name: "Punarvasu",     lord: "Jupiter", deity: "Aditi",           dasha: 16 },
  { name: "Pushya",        lord: "Saturn",  deity: "Brihaspati",      dasha: 19 },
  { name: "Ashlesha",      lord: "Mercury", deity: "Sarpas",          dasha: 17 },
  { name: "Magha",         lord: "Ketu",    deity: "Pitris",          dasha: 7 },
  { name: "Purva Phalguni",lord: "Venus",   deity: "Bhaga",           dasha: 20 },
  { name: "Uttara Phalguni",lord: "Sun",    deity: "Aryaman",         dasha: 6 },
  { name: "Hasta",         lord: "Moon",    deity: "Savitar",         dasha: 10 },
  { name: "Chitra",        lord: "Mars",    deity: "Vishvakarma",     dasha: 7 },
  { name: "Swati",         lord: "Rahu",    deity: "Vayu",            dasha: 18 },
  { name: "Vishakha",      lord: "Jupiter", deity: "Indra-Agni",      dasha: 16 },
  { name: "Anuradha",      lord: "Saturn",  deity: "Mitra",           dasha: 19 },
  { name: "Jyeshtha",      lord: "Mercury", deity: "Indra",           dasha: 17 },
  { name: "Moola",         lord: "Ketu",    deity: "Nirrti",          dasha: 7 },
  { name: "Purva Ashadha", lord: "Venus",   deity: "Apas",            dasha: 20 },
  { name: "Uttara Ashadha",lord: "Sun",     deity: "Vishvadevas",     dasha: 6 },
  { name: "Shravana",      lord: "Moon",    deity: "Vishnu",          dasha: 10 },
  { name: "Dhanishtha",    lord: "Mars",    deity: "Vasus",           dasha: 7 },
  { name: "Shatabhisha",   lord: "Rahu",    deity: "Varuna",          dasha: 18 },
  { name: "Purva Bhadra",  lord: "Jupiter", deity: "Aja Ekapada",     dasha: 16 },
  { name: "Uttara Bhadra", lord: "Saturn",  deity: "Ahir Budhnya",    dasha: 19 },
  { name: "Revati",        lord: "Mercury", deity: "Pushan",          dasha: 17 }
];

const GRAHAS = [
  { id: "Su", name: "Sun",     hi: "Surya",   color: "#e9c400", exalted: 0,  debilitated: 6,  ownSigns: [4],    mool: 4  },
  { id: "Mo", name: "Moon",    hi: "Chandra", color: "#c6c6c6", exalted: 1,  debilitated: 7,  ownSigns: [3],    mool: 1  },
  { id: "Ma", name: "Mars",    hi: "Mangal",  color: "#ff6b4a", exalted: 9,  debilitated: 3,  ownSigns: [0,7],  mool: 0  },
  { id: "Me", name: "Mercury", hi: "Budha",   color: "#4ade80", exalted: 5,  debilitated: 11, ownSigns: [2,5],  mool: 5  },
  { id: "Ju", name: "Jupiter", hi: "Guru",    color: "#fbbf24", exalted: 3,  debilitated: 9,  ownSigns: [8,11], mool: 8  },
  { id: "Ve", name: "Venus",   hi: "Shukra",  color: "#f0abfc", exalted: 11, debilitated: 5,  ownSigns: [1,6],  mool: 6  },
  { id: "Sa", name: "Saturn",  hi: "Shani",   color: "#64748b", exalted: 6,  debilitated: 0,  ownSigns: [9,10], mool: 10 },
  { id: "Ra", name: "Rahu",    hi: "Rahu",    color: "#6366f1", exalted: 1,  debilitated: 7,  ownSigns: [10],   mool: -1 },
  { id: "Ke", name: "Ketu",    hi: "Ketu",    color: "#fb923c", exalted: 7,  debilitated: 1,  ownSigns: [7],    mool: -1 }
];

const VIMSHOTTARI_ORDER = ["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
const VIMSHOTTARI_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17]; // total = 120 years

// Varna: Brahmin=3 > Kshatriya=2 > Vaishya=1 > Shudra=0
// Aries=Ksh, Taurus=Vai, Gemini=Shu, Cancer=Bra, Leo=Ksh, Virgo=Vai,
// Libra=Shu, Scorpio=Bra, Sagittarius=Ksh, Capricorn=Vai, Aquarius=Shu, Pisces=Bra
const RASHI_VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3];
// Vashya groupings
const RASHI_VASHYA = [0, 0, 1, 2, 0, 1, 1, 3, 0, 2, 1, 2];
// Gana: Deva=0, Manushya=1, Rakshasa=2
// Standard classification per Vedic texts:
// Deva:     Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana, Revati
// Manushya: Bharani, Rohini, Ardra, P.Phalguni, U.Phalguni, P.Ashadha, U.Ashadha, P.Bhadra, U.Bhadra
// Rakshasa: Krittika, Ashlesha, Magha, Chitra, Vishakha, Jyeshtha, Mula, Dhanishtha, Shatabhisha
const NAKSH_GANA = [
  0,  // 0  Ashwini       - Deva
  1,  // 1  Bharani       - Manushya
  2,  // 2  Krittika      - Rakshasa
  1,  // 3  Rohini        - Manushya
  0,  // 4  Mrigashira    - Deva
  1,  // 5  Ardra         - Manushya
  0,  // 6  Punarvasu     - Deva
  0,  // 7  Pushya        - Deva
  2,  // 8  Ashlesha      - Rakshasa
  2,  // 9  Magha         - Rakshasa
  1,  // 10 P.Phalguni    - Manushya
  1,  // 11 U.Phalguni    - Manushya
  0,  // 12 Hasta         - Deva
  2,  // 13 Chitra        - Rakshasa
  0,  // 14 Swati         - Deva
  2,  // 15 Vishakha      - Rakshasa
  0,  // 16 Anuradha      - Deva
  2,  // 17 Jyeshtha      - Rakshasa
  2,  // 18 Mula          - Rakshasa
  1,  // 19 P.Ashadha     - Manushya
  1,  // 20 U.Ashadha     - Manushya
  0,  // 21 Shravana      - Deva
  2,  // 22 Dhanishtha    - Rakshasa
  2,  // 23 Shatabhisha   - Rakshasa
  1,  // 24 P.Bhadra      - Manushya
  1,  // 25 U.Bhadra      - Manushya
  0   // 26 Revati        - Deva
];
// Nadi: Adi=0, Madhya=1, Antya=2 (cyclic pattern per standard texts)
const NAKSH_NADI = [
  0,1,2, 0,1,2, 0,1,2,  // Ashwini..Ashlesha
  2,1,0, 2,1,0, 2,1,0,  // Magha..Jyeshtha
  0,1,2, 0,1,2, 0,1,2   // Mula..Revati
];

// ─── ASTRONOMICAL UTILITIES ────────────────────────────────────

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

function _mod360(x) { return ((x % 360) + 360) % 360; }
function _sinD(d) { return Math.sin(d * DEG); }
function _cosD(d) { return Math.cos(d * DEG); }
function _tanD(d) { return Math.tan(d * DEG); }
function _atan2D(y, x) { return Math.atan2(y, x) * RAD; }

// ─── CORE: Parse date input ──────────────────────────────────

function _parseDate(dateStr) {
  if (!dateStr) return { year: 1990, month: 1, day: 1 };
  const months = { jan:1, feb:2, mar:3, apr:4, may:5, jun:6, jul:7, aug:8, sep:9, oct:10, nov:11, dec:12 };
  let d = dateStr.trim();
  let m = d.match(/^(\d{1,2})\s+([a-zA-Z]+)\s+(\d{4})$/);
  if (m) return { day: +m[1], month: months[m[2].toLowerCase().slice(0,3)] || 1, year: +m[3] };
  m = d.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return { year: +m[1], month: +m[2], day: +m[3] };
  const dt = new Date(d);
  if (!isNaN(dt)) return { year: dt.getFullYear(), month: dt.getMonth()+1, day: dt.getDate() };
  return { year: 1990, month: 1, day: 1 };
}

function _parseTime(timeStr) {
  if (!timeStr) return { h: 6, m: 0, s: 0 };
  let t = timeStr.trim().toUpperCase();
  let isPM = t.includes('PM'), isAM = t.includes('AM');
  t = t.replace(/[APM\s]/g, '');
  const parts = t.split(':').map(Number);
  let h = parts[0] || 0, mi = parts[1] || 0, s = parts[2] || 0;
  if (isPM && h < 12) h += 12;
  if (isAM && h === 12) h = 0;
  return { h, m: mi, s };
}

// ─── JULIAN DAY (Meeus Ch.7) ──────────────────────────────────

function _julianDay(year, month, day, ut) {
  // ut = universal time in decimal hours
  if (month <= 2) { year--; month += 12; }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + (ut || 0) / 24.0 + B - 1524.5;
}

// ─── LAHIRI AYANAMSHA ──────────────────────────────────────────
// Based on Indian Astronomical Ephemeris standard

function _lahiriAyanamsha(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  // Reference: 23°51'11.28" at J2000.0 = 23.8531333°
  // Precession: ~50.29" per year
  const aya = 23.8531333 + (50.2909 / 3600) * T * 100;
  return aya;
}

// ─── OBLIQUITY OF ECLIPTIC (Meeus Ch.22) ─────────────────────

function _obliquity(T) {
  return 23.4392911 - 0.0130042 * T - 0.00000164 * T * T + 0.000000503 * T * T * T;
}

// ─── SUN'S LONGITUDE (Meeus Ch.25) ────────────────────────────

function _sunLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  // Geometric mean longitude
  const L0 = _mod360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  // Mean anomaly
  const M = _mod360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  // Equation of center
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * _sinD(M)
          + (0.019993 - 0.000101 * T) * _sinD(2 * M)
          + 0.000289 * _sinD(3 * M);
  // Sun's true longitude
  const sunTrue = _mod360(L0 + C);
  // Apparent longitude (aberration + nutation)
  const omega = 125.04 - 1934.136 * T;
  const apparent = sunTrue - 0.00569 - 0.00478 * _sinD(omega);
  return _mod360(apparent);
}

// ─── MOON'S LONGITUDE (Meeus Ch.47) ───────────────────────────
// Using the major periodic terms for ~0.3° accuracy

function _moonLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  // Fundamental arguments
  const Lp = _mod360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D  = _mod360(297.8501921 + 445267.1114034  * T - 0.0018819 * T * T);
  const M  = _mod360(357.5291092 + 35999.0502909   * T - 0.0001536 * T * T);
  const Mp = _mod360(134.9633964 + 477198.8675055   * T + 0.0087414 * T * T);
  const F  = _mod360(93.2720950  + 483202.0175233   * T - 0.0036539 * T * T);

  const Dr = D * DEG, Mr = M * DEG, Mpr = Mp * DEG, Fr = F * DEG;

  // Sum of principal terms for longitude (from Meeus Table 47.A)
  let sumL = 0;
  sumL += 6288774 * Math.sin(Mpr);
  sumL += 1274027 * Math.sin(2*Dr - Mpr);
  sumL += 658314 * Math.sin(2*Dr);
  sumL += 213618 * Math.sin(2*Mpr);
  sumL -= 185116 * Math.sin(Mr);
  sumL -= 114332 * Math.sin(2*Fr);
  sumL += 58793 * Math.sin(2*Dr - 2*Mpr);
  sumL += 57066 * Math.sin(2*Dr - Mr - Mpr);
  sumL += 53322 * Math.sin(2*Dr + Mpr);
  sumL += 45758 * Math.sin(2*Dr - Mr);
  sumL -= 40923 * Math.sin(Mr - Mpr);
  sumL -= 34720 * Math.sin(Dr);
  sumL -= 30383 * Math.sin(Mr + Mpr);
  sumL += 15327 * Math.sin(2*Dr - 2*Fr);
  sumL -= 12528 * Math.sin(Mpr + 2*Fr);
  sumL += 10980 * Math.sin(Mpr - 2*Fr);
  sumL += 10675 * Math.sin(4*Dr - Mpr);
  sumL += 10034 * Math.sin(3*Mpr);
  sumL += 8548 * Math.sin(4*Dr - 2*Mpr);
  sumL -= 7888 * Math.sin(2*Dr + Mr - Mpr);
  sumL -= 6766 * Math.sin(2*Dr + Mr);
  sumL -= 5163 * Math.sin(Dr - Mpr);
  sumL += 4987 * Math.sin(Dr + Mr);
  sumL += 4036 * Math.sin(2*Dr - Mr + Mpr);
  sumL += 3994 * Math.sin(2*Dr + 2*Mpr);
  sumL += 3861 * Math.sin(4*Dr);
  sumL += 3665 * Math.sin(2*Dr - 3*Mpr);
  sumL -= 2689 * Math.sin(Mr - 2*Mpr);
  sumL -= 2602 * Math.sin(2*Dr - Mpr + 2*Fr);
  sumL += 2390 * Math.sin(2*Dr - Mr - 2*Mpr);
  sumL -= 2348 * Math.sin(Dr + Mpr);
  sumL += 2236 * Math.sin(2*Dr - 2*Mr);
  sumL -= 2120 * Math.sin(Mr + 2*Mpr);
  sumL -= 2069 * Math.sin(2*Mr);

  return _mod360(Lp + sumL / 1000000.0);
}

// ─── RAHU / MEAN LUNAR NODE (Meeus Ch.47) ─────────────────────

function _rahuLongitude(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  // Mean longitude of ascending node
  let omega = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441.0;
  return _mod360(omega);
}

// ─── PLANETARY LONGITUDES (JPL Keplerian Elements + Meeus) ────
// Uses JPL's Keplerian elements for 3000BC–3000AD (Standish 1992)
// Converts heliocentric ecliptic to geocentric ecliptic

const PLANET_ELEMENTS = {
  // [a0, a1]  = semi-major axis (AU) + rate per century
  // [e0, e1]  = eccentricity + rate
  // [I0, I1]  = inclination (deg) + rate
  // [L0, L1]  = mean longitude (deg) + rate
  // [w0, w1]  = longitude of perihelion (deg) + rate
  // [O0, O1]  = longitude of ascending node (deg) + rate
  Mercury: {
    a:[0.38709927, 0.00000037], e:[0.20563593, 0.00001906], I:[7.00497902, -0.00594749],
    L:[252.25032350, 149472.67411175], w:[77.45779628, 0.16047689], O:[48.33076593, -0.12534081]
  },
  Venus: {
    a:[0.72333566, 0.00000390], e:[0.00677672, -0.00004107], I:[3.39467605, -0.00078890],
    L:[181.97909950, 58517.81538729], w:[131.60246718, 0.00268329], O:[76.67984255, -0.27769418]
  },
  Earth: {
    a:[1.00000261, 0.00000562], e:[0.01671123, -0.00004392], I:[-0.00001531, -0.01294668],
    L:[100.46457166, 35999.37244981], w:[102.93768193, 0.32327364], O:[0.0, 0.0]
  },
  Mars: {
    a:[1.52371034, 0.00001847], e:[0.09339410, 0.00007882], I:[1.84969142, -0.00813131],
    L:[355.45332970, 19140.30268499], w:[336.05637041, 0.44441088], O:[49.55953891, -0.29257343]
  },
  Jupiter: {
    a:[5.20288700, -0.00011607], e:[0.04838624, -0.00013253], I:[1.30439695, -0.00183714],
    L:[34.39644051, 3034.74612775], w:[14.72847983, 0.21252668], O:[100.47390909, 0.20469106]
  },
  Saturn: {
    a:[9.53667594, -0.00125060], e:[0.05386179, -0.00050991], I:[2.48599187, 0.00193609],
    L:[49.95424423, 1222.49362201], w:[92.59887831, -0.41897216], O:[113.66242448, -0.28867794]
  }
};

function _solveKepler(M, e) {
  // Solve M = E - e*sin(E) by Newton-Raphson
  let E = M;
  for (let i = 0; i < 15; i++) {
    const dE = (E - e * RAD * _sinD(E) - M) / (1 - e * _cosD(E));
    E -= dE;
    if (Math.abs(dE) < 1e-8) break;
  }
  return E;
}

function _heliocentricLongitude(planetName, T) {
  const el = PLANET_ELEMENTS[planetName];
  if (!el) return 0;
  
  const a = el.a[0] + el.a[1] * T;
  const e = el.e[0] + el.e[1] * T;
  const I = el.I[0] + el.I[1] * T;
  const L = _mod360(el.L[0] + el.L[1] * T);
  const wbar = _mod360(el.w[0] + el.w[1] * T);
  const O = _mod360(el.O[0] + el.O[1] * T);
  
  const w = wbar - O; // argument of perihelion
  const M = _mod360(L - wbar); // mean anomaly
  
  const E = _solveKepler(M, e); // eccentric anomaly
  
  // True anomaly
  const xv = a * (_cosD(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * _sinD(E);
  const nu = _mod360(_atan2D(yv, xv)); // true anomaly
  const r = Math.sqrt(xv * xv + yv * yv); // radius
  
  // Heliocentric ecliptic coordinates
  const xh = r * (_cosD(O) * _cosD(nu + w) - _sinD(O) * _sinD(nu + w) * _cosD(I));
  const yh = r * (_sinD(O) * _cosD(nu + w) + _cosD(O) * _sinD(nu + w) * _cosD(I));
  const zh = r * _sinD(nu + w) * _sinD(I);
  
  return { x: xh, y: yh, z: zh, r, lon: _mod360(nu + wbar) };
}

function _planetGeocentricLongitude(planetName, jd) {
  const T = (jd - 2451545.0) / 36525.0;  
  
  // Get heliocentric positions of planet and Earth
  const planet = _heliocentricLongitude(planetName, T);
  const earth = _heliocentricLongitude('Earth', T);
  
  // Geocentric ecliptic coordinates
  const xg = planet.x - earth.x;
  const yg = planet.y - earth.y;
  const zg = planet.z - earth.z;
  
  // Ecliptic longitude
  const lon = _mod360(_atan2D(yg, xg));
  return lon;
}

// ─── ASCENDANT (Lagna) CALCULATION ────────────────────────────

function _calcAscendant(jd, lat, lng) {
  const T = (jd - 2451545.0) / 36525.0;
  
  // Greenwich Mean Sidereal Time (Meeus Ch.12)
  const GMST = _mod360(280.46061837 + 360.98564736629 * (jd - 2451545.0) 
    + 0.000387933 * T * T - T * T * T / 38710000.0);
  
  // Local Sidereal Time
  const LST = _mod360(GMST + lng);
  
  // Obliquity of ecliptic
  const eps = _obliquity(T);
  
  // Ascendant formula (Meeus)
  const ascRad = Math.atan2(
    _cosD(LST),
    -(_sinD(LST) * _cosD(eps) + _tanD(lat) * _sinD(eps))
  );
  
  let asc = ascRad * RAD;
  // Normalize to 0-360°
  asc = _mod360(asc);
  
  return asc;
}

// ─── RETROGRADE DETECTION ─────────────────────────────────────
// Planet is retrograde when geocentric longitude is decreasing

function _isRetrograde(planetName, jd) {
  if (planetName === 'Sun' || planetName === 'Moon') return false;
  const lon1 = _planetGeocentricLongitude(planetName, jd - 1);
  const lon2 = _planetGeocentricLongitude(planetName, jd + 1);
  let diff = lon2 - lon1;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff < 0;
}

// ─── VARA (Day of Week) ──────────────────────────────────────

function _vara(jd) {
  // JD 0 was Monday, Julian Day mod 7 gives day
  const dayNames = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const idx = Math.floor(jd + 0.5) % 7;
  return dayNames[idx];
}

// ─── MAIN: Generate Chart with Real Astronomy ─────────────────

function generateChart(name, dateStr, timeStr, place, location) {
  const date = _parseDate(dateStr);
  const time = _parseTime(timeStr);
  
  const lat = (location && location.lat) || 28.6139;
  const lng = (location && location.lng) || 77.209;
  const tz  = (location && location.tz)  || 5.5;
  
  // Convert local time to Universal Time
  const ut = time.h + time.m / 60.0 + time.s / 3600.0 - tz;
  const jd = _julianDay(date.year, date.month, date.day, ut);
  
  // Ayanamsha
  const ayanamsha = _lahiriAyanamsha(jd);
  
  // ── Tropical longitudes ──
  const tropSun  = _sunLongitude(jd);
  const tropMoon = _moonLongitude(jd);
  const tropRahu = _rahuLongitude(jd);
  const tropMerc = _planetGeocentricLongitude('Mercury', jd);
  const tropVen  = _planetGeocentricLongitude('Venus', jd);
  const tropMars = _planetGeocentricLongitude('Mars', jd);
  const tropJup  = _planetGeocentricLongitude('Jupiter', jd);
  const tropSat  = _planetGeocentricLongitude('Saturn', jd);
  
  // ── Convert to sidereal (Lahiri) ──
  const sidPositions = {
    Su: _mod360(tropSun - ayanamsha),
    Mo: _mod360(tropMoon - ayanamsha),
    Ma: _mod360(tropMars - ayanamsha),
    Me: _mod360(tropMerc - ayanamsha),
    Ju: _mod360(tropJup - ayanamsha),
    Ve: _mod360(tropVen - ayanamsha),
    Sa: _mod360(tropSat - ayanamsha),
    Ra: _mod360(tropRahu - ayanamsha),
    Ke: _mod360(tropRahu - ayanamsha + 180)
  };
  
  // ── Ascendant (tropical then convert to sidereal) ──
  const tropAsc = _calcAscendant(jd, lat, lng);
  const sidAsc = _mod360(tropAsc - ayanamsha);
  const ascSign = Math.floor(sidAsc / 30);
  const ascDeg = sidAsc % 30;
  
  // ── Retrograde status ──
  const retroStatus = {
    Ma: _isRetrograde('Mars', jd),
    Me: _isRetrograde('Mercury', jd),
    Ju: _isRetrograde('Jupiter', jd),
    Ve: _isRetrograde('Venus', jd),
    Sa: _isRetrograde('Saturn', jd)
  };
  
  // ── Build planet objects ──
  const planets = [];
  
  for (let i = 0; i < GRAHAS.length; i++) {
    const g = GRAHAS[i];
    const sidLong = sidPositions[g.id];
    const signIndex = Math.floor(sidLong / 30);
    const totalDeg = sidLong % 30;
    const deg = Math.floor(totalDeg);
    const minFrac = (totalDeg - deg) * 60;
    const min = Math.floor(minFrac);
    const sec = Math.floor((minFrac - min) * 60);
    
    // Nakshatra
    const nakshIndex = Math.floor(sidLong / (360 / 27)) % 27;
    const pada = Math.floor((sidLong % (360 / 27)) / (360 / 108)) + 1;
    
    // Retrograde
    const isRetro = retroStatus[g.id] || false;
    
    // Dignity
    let dignity = 'Neutral';
    if (signIndex === g.exalted) dignity = 'Exalted';
    else if (signIndex === g.debilitated) dignity = 'Debilitated';
    else if (g.ownSigns.includes(signIndex)) dignity = 'Own Sign';
    else if (signIndex === g.mool && g.mool >= 0) dignity = 'Moolatrikona';
    
    // Combustion
    let isCombust = false;
    if (g.id !== 'Su' && g.id !== 'Ra' && g.id !== 'Ke') {
      const diff = Math.abs(sidPositions.Su - sidLong);
      const angSep = diff > 180 ? 360 - diff : diff;
      // Standard combustion ranges
      const combustRange = { Mo:12, Ma:17, Me:14, Ju:11, Ve:10, Sa:15 };
      isCombust = angSep < (combustRange[g.id] || 10);
    }
    
    planets.push({
      id: g.id, name: g.name, hi: g.hi, color: g.color,
      signIndex,
      sign: RASHI[signIndex],
      degrees: totalDeg,
      deg, min, sec,
      nakshatra: NAKSHATRAS[nakshIndex],
      nakshatraIndex: nakshIndex,
      pada,
      isRetrograde: isRetro,
      dignity,
      isCombust,
      absLongitude: sidLong
    });
  }
  
  // ── Houses ──
  const houses = Array(12).fill(null).map(() => []);
  planets.forEach(p => {
    const houseNum = ((p.signIndex - ascSign + 12) % 12);
    houses[houseNum].push(p);
  });
  
  // ── Panchanga ──
  const sunP = planets.find(p => p.id === 'Su');
  const moonP = planets.find(p => p.id === 'Mo');
  
  // Tithi: based on Moon-Sun angular distance
  const tithiAngle = _mod360(moonP.absLongitude - sunP.absLongitude);
  const tithiNum = Math.floor(tithiAngle / 12) + 1;
  const tithiNames = [
    "Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami",
    "Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima",
    "Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami",
    "Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"
  ];
  const paksha = tithiAngle < 180 ? "Shukla" : "Krishna";
  
  // Yoga
  const yogaSun = _mod360(tropSun);
  const yogaMoon = _mod360(tropMoon);
  const yogaIndex = Math.floor(_mod360(yogaSun + yogaMoon) / (360 / 27)) % 27;
  const yogaNames = ["Vishkambha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma",
    "Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata",
    "Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"];
  
  // Karana
  const karanaIndex = Math.floor(tithiAngle / 6) % 11;
  const karanaNames = ["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti",
    "Shakuni","Chatushpada","Naga","Kimstughna"];
  
  // Vara (day of week from Julian Day)
  const vara = _vara(jd);

  return {
    name: name || 'Unknown',
    date, time, place,
    location: { lat, lng, tz },
    jd,
    ayanamsha: Math.round(ayanamsha * 100) / 100,
    ascendant: {
      signIndex: ascSign,
      sign: RASHI[ascSign],
      degrees: ascDeg,
      deg: Math.floor(ascDeg),
      min: Math.floor((ascDeg % 1) * 60),
      sec: Math.floor(((ascDeg % 1) * 60 % 1) * 60)
    },
    planets,
    houses,
    panchanga: {
      tithi: `${paksha} ${tithiNames[(tithiNum - 1) % 30]}`,
      nakshatra: moonP.nakshatra.name,
      yoga: yogaNames[yogaIndex],
      karana: karanaNames[karanaIndex],
      vara
    },
    moonNakshatra: moonP.nakshatraIndex,
    moonSign: moonP.signIndex
  };
}

// ─── Navamsha (D9) calculation ───────────────────────────────

function generateNavamsha(chart) {
  const navPlanets = chart.planets.map(p => {
    // Navamsha sign = (sign * 9 + pada - 1) % 12 for fire signs, etc.
    // Simplified: navamsha division
    const absLong = p.absLongitude;
    const navamshaDiv = absLong / (360/108); // 108 navamsha divisions
    const navSign = Math.floor(navamshaDiv) % 12;
    
    return {
      ...p,
      signIndex: navSign,
      sign: RASHI[navSign],
      // Recalculate dignity for navamsha
      dignity: navSign === GRAHAS.find(g => g.id === p.id).exalted ? 'Exalted' :
               navSign === GRAHAS.find(g => g.id === p.id).debilitated ? 'Debilitated' :
               GRAHAS.find(g => g.id === p.id).ownSigns.includes(navSign) ? 'Own Sign' : 'Neutral'
    };
  });
  
  const navHouses = Array(12).fill(null).map(() => []);
  navPlanets.forEach(p => {
    const houseNum = ((p.signIndex - chart.ascendant.signIndex + 12) % 12);
    navHouses[houseNum].push(p);
  });
  
  // Vargottama: planet in same sign in both D1 and D9
  navPlanets.forEach((np, i) => {
    np.isVargottama = np.signIndex === chart.planets[i].signIndex;
  });
  
  return { planets: navPlanets, houses: navHouses };
}

// ─── Ashta Koota Milan ──────────────────────────────────────

// Naisargika (Natural) Planetary Friendship Table
// 1 = friend, 0 = neutral, -1 = enemy
const GRAHA_FRIENDSHIP = {
  Sun:     { Moon:1, Mars:1, Jupiter:1, Mercury:0, Venus:-1, Saturn:-1 },
  Moon:    { Sun:1, Mercury:1, Mars:0, Jupiter:0, Venus:0, Saturn:0 },
  Mars:    { Sun:1, Moon:1, Jupiter:1, Venus:0, Saturn:0, Mercury:-1 },
  Mercury: { Sun:1, Venus:1, Mars:0, Jupiter:0, Saturn:0, Moon:-1 },
  Jupiter: { Sun:1, Moon:1, Mars:1, Saturn:0, Mercury:-1, Venus:-1 },
  Venus:   { Mercury:1, Saturn:1, Mars:0, Jupiter:0, Sun:-1, Moon:-1 },
  Saturn:  { Mercury:1, Venus:1, Jupiter:0, Sun:-1, Moon:-1, Mars:-1 },
  Rahu:    { Mercury:1, Venus:1, Saturn:1, Jupiter:0, Sun:-1, Moon:-1, Mars:-1 },
  Ketu:    { Mars:1, Jupiter:1, Saturn:0, Sun:-1, Moon:-1, Mercury:-1, Venus:-1 }
};

function _getFriendship(lord1Id, lord2Id) {
  if (lord1Id === lord2Id) return 1; // Same lord = friend
  const table = GRAHA_FRIENDSHIP[lord1Id];
  if (!table) return 0;
  return table[lord2Id] !== undefined ? table[lord2Id] : 0;
}

// Vashya compatibility groups
// 0=Manav(Human), 1=Vanchar(Wild), 2=Chatushpad(Quadruped), 3=Jalchar(Aquatic), 4=Keeta(Insect)
// Aries=2, Taurus=2, Gemini=0, Cancer=3, Leo=1, Virgo=0,
// Libra=0, Scorpio=4, Sagittarius=0, Capricorn=1, Aquarius=3, Pisces=3
const VASHYA_GROUP = [2, 2, 0, 3, 1, 0, 0, 4, 0, 1, 3, 3];

// Vashya compatibility matrix: [g1][g2] = points (max 2)
// Same group=2, compatible=1, neutral=0.5, incompatible=0
const VASHYA_MATRIX = [
  // Mnv  Wld  Qdr  Aqu  Ins
  [  2,   1,   1, 0.5, 0  ], // Manav
  [  1,   2, 0.5,   0, 0  ], // Vanchar
  [  1, 0.5,   2,   1, 0  ], // Chatushpad
  [0.5,   0,   1,   2, 1  ], // Jalchar
  [  0,   0,   0,   1, 2  ]  // Keeta
];

// Yoni animals (14 types, each nakshatra has one)
// 0=Horse, 1=Elephant, 2=Sheep, 3=Serpent, 4=Dog, 5=Cat, 6=Rat, 7=Cow,
// 8=Buffalo, 9=Tiger, 10=Deer, 11=Monkey, 12=Mongoose, 13=Lion
const NAKSH_YONI_ANIMAL = [
  0,  // 0  Ashwini       - Horse (Male)
  1,  // 1  Bharani       - Elephant (Male)
  2,  // 2  Krittika      - Sheep (Female)
  3,  // 3  Rohini        - Serpent (Male)
  3,  // 4  Mrigashira    - Serpent (Female)
  4,  // 5  Ardra         - Dog (Female)
  5,  // 6  Punarvasu     - Cat (Male)
  2,  // 7  Pushya        - Sheep (Male)
  5,  // 8  Ashlesha      - Cat (Female)
  6,  // 9  Magha         - Rat (Male)
  6,  // 10 P.Phalguni    - Rat (Female)
  7,  // 11 U.Phalguni    - Cow (Male)
  8,  // 12 Hasta         - Buffalo (Female)
  9,  // 13 Chitra        - Tiger (Female)
  8,  // 14 Swati         - Buffalo (Male)
  9,  // 15 Vishakha      - Tiger (Male)
  10, // 16 Anuradha      - Deer (Female)
  10, // 17 Jyeshtha      - Deer (Male)
  4,  // 18 Mula          - Dog (Male)
  11, // 19 P.Ashadha     - Monkey (Male)
  12, // 20 U.Ashadha     - Mongoose (Male)
  11, // 21 Shravana      - Monkey (Female)
  13, // 22 Dhanishtha    - Lion (Female)
  0,  // 23 Shatabhisha   - Horse (Female)
  13, // 24 P.Bhadra      - Lion (Male)
  7,  // 25 U.Bhadra      - Cow (Female)
  1   // 26 Revati        - Elephant (Female)
];

// 14x14 Yoni compatibility matrix (standard Vedic texts)
// Rows/Cols: 0=Horse,1=Elephant,2=Sheep,3=Serpent,4=Dog,5=Cat,6=Rat,
//            7=Cow,8=Buffalo,9=Tiger,10=Deer,11=Monkey,12=Mongoose,13=Lion
const YONI_COMPAT = [
//  Hor  Ele  She  Ser  Dog  Cat  Rat  Cow  Buf  Tig  Dee  Mon  Mng  Lio
  [ 4,   2,   2,   3,   2,   2,   2,   2,   0,   1,   1,   3,   2,   2 ], // Horse
  [ 2,   4,   3,   2,   2,   2,   2,   2,   3,   1,   1,   2,   2,   0 ], // Elephant
  [ 2,   3,   4,   2,   1,   2,   1,   3,   3,   1,   2,   0,   2,   1 ], // Sheep
  [ 3,   2,   2,   4,   2,   1,   1,   1,   2,   2,   2,   2,   0,   2 ], // Serpent
  [ 2,   2,   1,   2,   4,   2,   2,   2,   2,   1,   0,   2,   1,   2 ], // Dog
  [ 2,   2,   2,   1,   2,   4,   0,   2,   2,   2,   2,   3,   2,   1 ], // Cat
  [ 2,   2,   1,   1,   2,   0,   4,   2,   2,   2,   3,   2,   1,   2 ], // Rat
  [ 2,   2,   3,   1,   2,   2,   2,   4,   3,   0,   3,   2,   2,   1 ], // Cow
  [ 0,   3,   3,   2,   2,   2,   2,   3,   4,   1,   2,   2,   1,   2 ], // Buffalo
  [ 1,   1,   1,   2,   1,   2,   2,   0,   1,   4,   1,   2,   3,   3 ], // Tiger
  [ 1,   1,   2,   2,   0,   2,   3,   3,   2,   1,   4,   2,   2,   2 ], // Deer
  [ 3,   2,   0,   2,   2,   3,   2,   2,   2,   2,   2,   4,   3,   2 ], // Monkey
  [ 2,   2,   2,   0,   1,   2,   1,   2,   1,   3,   2,   3,   4,   2 ], // Mongoose
  [ 2,   0,   1,   2,   2,   1,   2,   1,   2,   3,   2,   2,   2,   4 ]  // Lion
];

function calculateAshtaKoota(chart1, chart2) {
  const mn1 = chart1.moonNakshatra;
  const mn2 = chart2.moonNakshatra;
  const ms1 = chart1.moonSign;
  const ms2 = chart2.moonSign;
  
  // ── 1. Varna (max 1) ──
  // Varna of groom should be >= Varna of bride
  // Brahmin(3) > Kshatriya(2) > Vaishya(1) > Shudra(0)
  const v1 = RASHI_VARNA[ms1]; // groom
  const v2 = RASHI_VARNA[ms2]; // bride
  const varna = v1 >= v2 ? 1 : 0;
  
  // ── 2. Vashya (max 2) ──
  const vg1 = VASHYA_GROUP[ms1];
  const vg2 = VASHYA_GROUP[ms2];
  const vashya = VASHYA_MATRIX[vg1][vg2];
  
  // ── 3. Tara (max 3) ──
  // Count nakshatras from groom's to bride's and vice versa
  // Divide by 9 to get Tara group (1-9). Favorable: 1,2,4,6,8. Unfavorable: 3,5,7,9
  const tara12 = ((mn2 - mn1 + 27) % 27); // bride from groom
  const tara21 = ((mn1 - mn2 + 27) % 27); // groom from bride
  const taraGroup12 = (tara12 % 9) || 9; // 1-9
  const taraGroup21 = (tara21 % 9) || 9;
  const taraFavorable = [1, 2, 4, 6, 8];
  const t1ok = taraFavorable.includes(taraGroup12);
  const t2ok = taraFavorable.includes(taraGroup21);
  const tara = (t1ok && t2ok) ? 3 : (t1ok || t2ok) ? 1.5 : 0;
  
  // ── 4. Yoni (max 4) ──
  // Use standard 14x14 Yoni compatibility matrix
  const ya1 = NAKSH_YONI_ANIMAL[mn1];
  const ya2 = NAKSH_YONI_ANIMAL[mn2];
  const yoni = YONI_COMPAT[ya1][ya2];
  
  // ── 5. Graha Maitri (max 5) ──
  // Based on the Naisargika friendship of the Moon sign lords
  const lord1Id = RASHI[ms1].lord; // e.g., "Ma" for Aries
  const lord2Id = RASHI[ms2].lord;
  const f12 = _getFriendship(lord1Id, lord2Id); // lord1's view of lord2
  const f21 = _getFriendship(lord2Id, lord1Id); // lord2's view of lord1
  const friendSum = f12 + f21;
  let maitri;
  if (lord1Id === lord2Id) maitri = 5;              // Same lord
  else if (friendSum >= 2) maitri = 5;              // Both friends
  else if (friendSum === 1) maitri = 4;             // One friend, one neutral
  else if (friendSum === 0 && f12 >= 0) maitri = 3; // Both neutral
  else if (friendSum === 0) maitri = 1;             // One friend, one enemy (cancel)
  else if (friendSum === -1) maitri = 0.5;          // One neutral, one enemy
  else maitri = 0;                                   // Both enemies
  
  // ── 6. Gana (max 6) ──
  // Standard scoring: Same=6, Deva-Manushya=5, Manushya-Rakshasa=1, Deva-Rakshasa=0
  const g1 = NAKSH_GANA[mn1];
  const g2 = NAKSH_GANA[mn2];
  let gana;
  if (g1 === g2) gana = 6;
  else if (Math.abs(g1 - g2) === 1) {
    // Deva(0)-Manushya(1) = 5, Manushya(1)-Rakshasa(2) = 1
    gana = (g1 + g2 === 1) ? 5 : 1; // D+M=5, M+R=1
  }
  else gana = 0; // Deva-Rakshasa
  
  // ── 7. Bhakoot (max 7) ──
  // Dosha pairs: 2/12, 5/9, 6/8
  const signDiff = ((ms2 - ms1 + 12) % 12);
  const bhakootBad = [1, 4, 5, 7, 8, 11]; // 2/12→1,11 | 5/9→4,8 | 6/8→5,7
  const bhakoot = bhakootBad.includes(signDiff) ? 0 : 7;
  
  // ── 8. Nadi (max 8) ──
  // Same Nadi = 0 (dosha), different = 8
  const n1 = NAKSH_NADI[mn1];
  const n2 = NAKSH_NADI[mn2];
  const nadi = n1 !== n2 ? 8 : 0;
  
  const total = varna + vashya + tara + yoni + maitri + gana + bhakoot + nadi;
  
  const kootas = [
    { name: "Varna",   max: 1, score: varna,   desc: "Spiritual compatibility & ego level" },
    { name: "Vashya",  max: 2, score: vashya,  desc: "Mutual attraction & dominance balance" },
    { name: "Tara",    max: 3, score: tara,    desc: "Birth star compatibility & health" },
    { name: "Yoni",    max: 4, score: yoni,    desc: "Physical & sexual compatibility" },
    { name: "Maitri",  max: 5, score: maitri,  desc: "Mental compatibility & friendship" },
    { name: "Gana",    max: 6, score: gana,    desc: "Temperament & behavior match" },
    { name: "Bhakoot", max: 7, score: bhakoot, desc: "Love & financial prosperity" },
    { name: "Nadi",    max: 8, score: nadi,    desc: "Health of progeny & gene compatibility" }
  ];
  
  let verdictText, verdictLevel;
  if (total >= 28) { verdictText = "EXCELLENT MATCH"; verdictLevel = "excellent"; }
  else if (total >= 21) { verdictText = "GOOD MATCH"; verdictLevel = "good"; }
  else if (total >= 18) { verdictText = "AVERAGE MATCH"; verdictLevel = "average"; }
  else { verdictText = "BELOW AVERAGE"; verdictLevel = "poor"; }
  
  return { kootas, total, max: 36, verdict: verdictText, verdictLevel };
}

// ─── Manglik Dosha ───────────────────────────────────────────

function checkManglik(chart) {
  const mars = chart.planets.find(p => p.id === 'Ma');
  const marsHouse = ((mars.signIndex - chart.ascendant.signIndex + 12) % 12);
  // Houses 1, 2, 4, 7, 8, 12 from Lagna
  const manglikHouses = [0, 1, 3, 6, 7, 11];
  const isManglik = manglikHouses.includes(marsHouse);
  
  // Check from Moon also
  const moonSign = chart.planets.find(p => p.id === 'Mo').signIndex;
  const marsFromMoon = ((mars.signIndex - moonSign + 12) % 12);
  const isManglikFromMoon = manglikHouses.includes(marsFromMoon);
  
  // Cancellation conditions
  let cancelled = false;
  if (mars.signIndex === 0 || mars.signIndex === 7) cancelled = true; // Mars in own sign
  if (chart.planets.find(p => p.id === 'Ju')) {
    const jupHouse = ((chart.planets.find(p => p.id === 'Ju').signIndex - chart.ascendant.signIndex + 12) % 12);
    if (jupHouse === 0 || jupHouse === 6) cancelled = true; // Jupiter aspects help
  }
  
  return {
    fromLagna: isManglik,
    fromMoon: isManglikFromMoon,
    isManglik: isManglik || isManglikFromMoon,
    cancelled,
    marsHouse: marsHouse + 1,
    severity: (isManglik && isManglikFromMoon) ? "High" : (isManglik || isManglikFromMoon) ? "Moderate" : "None"
  };
}

// ─── Vimshottari Dasha ──────────────────────────────────────

function calculateDasha(chart) {
  const moonNak = chart.moonNakshatra;
  const moonLord = NAKSHATRAS[moonNak].lord;
  
  // Find starting dasha lord
  const startIdx = VIMSHOTTARI_ORDER.indexOf(moonLord);
  
  const moon = chart.planets.find(p => p.id === 'Mo');
  const nakSpan = 360 / 27;
  const posInNak = (moon.absLongitude % nakSpan) / nakSpan; // 0..1
  
  // Remaining dasha of birth dasha
  const firstDashaYears = VIMSHOTTARI_YEARS[startIdx];
  const remainingYears = firstDashaYears * (1 - posInNak);
  
  const birthYear = chart.date.year;
  const dashas = [];
  let cumulative = 0;
  
  for (let i = 0; i < 9; i++) {
    const idx = (startIdx + i) % 9;
    const years = i === 0 ? remainingYears : VIMSHOTTARI_YEARS[idx];
    const startYear = birthYear + cumulative;
    cumulative += years;
    const endYear = birthYear + cumulative;
    
    // Antardasha periods within this Mahadasha
    const antardashas = [];
    let adCum = 0;
    for (let j = 0; j < 9; j++) {
      const adIdx = (idx + j) % 9;
      const adYears = (VIMSHOTTARI_YEARS[idx] * VIMSHOTTARI_YEARS[adIdx]) / 120;
      const actualAdYears = (years / VIMSHOTTARI_YEARS[idx]) * adYears * (VIMSHOTTARI_YEARS[idx] / years || 1);
      const adStart = startYear + adCum;
      adCum += (i === 0 ? adYears * (years / firstDashaYears) : adYears);
      const adEnd = startYear + adCum;
      
      antardashas.push({
        lord: VIMSHOTTARI_ORDER[adIdx],
        startYear: Math.round(adStart * 10) / 10,
        endYear: Math.round(adEnd * 10) / 10,
        years: Math.round((adEnd - adStart) * 10) / 10
      });
    }
    
    dashas.push({
      lord: VIMSHOTTARI_ORDER[idx],
      startYear: Math.round(startYear * 10) / 10,
      endYear: Math.round(endYear * 10) / 10,
      years: Math.round(years * 10) / 10,
      antardashas
    });
  }
  
  // Find current dasha (based on current year)
  const now = new Date().getFullYear() + (new Date().getMonth() / 12);
  const currentMD = dashas.find(d => now >= d.startYear && now < d.endYear) || dashas[0];
  const currentAD = currentMD.antardashas.find(a => now >= a.startYear && now < a.endYear) || currentMD.antardashas[0];
  
  const mdProgress = Math.min(100, Math.max(0, ((now - currentMD.startYear) / (currentMD.endYear - currentMD.startYear)) * 100));
  const adProgress = Math.min(100, Math.max(0, ((now - currentAD.startYear) / (currentAD.endYear - currentAD.startYear)) * 100));
  
  return {
    dashas,
    current: {
      mahadasha: currentMD,
      antardasha: currentAD,
      mdProgress: Math.round(mdProgress),
      adProgress: Math.round(adProgress)
    }
  };
}

// ─── SVG CHART RENDERING ────────────────────────────────────

function renderNorthIndianChart(containerId, chartData, title, dCode) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const ascSign = chartData.ascendant ? chartData.ascendant.signIndex : 0;
  const houses = chartData.houses;
  
  let planetsSVG = '';
  let signsSVG = '';
  
  // House coordinates for North Indian diamond chart
  const houseCoords = [
    { x: 200, y: 95,  tx: 200, ty: 135 },  // H1 - Top center
    { x: 120, y: 50,  tx: 130, ty: 75  },  // H2
    { x: 55,  y: 95,  tx: 80,  ty: 120 },  // H3
    { x: 55,  y: 200, tx: 80,  ty: 200 },  // H4 - Left
    { x: 55,  y: 305, tx: 80,  ty: 280 },  // H5
    { x: 120, y: 350, tx: 130, ty: 325 },  // H6
    { x: 200, y: 305, tx: 200, ty: 265 },  // H7 - Bottom center
    { x: 280, y: 350, tx: 270, ty: 325 },  // H8
    { x: 345, y: 305, tx: 320, ty: 280 },  // H9
    { x: 345, y: 200, tx: 320, ty: 200 },  // H10 - Right
    { x: 345, y: 95,  tx: 320, ty: 120 },  // H11
    { x: 280, y: 50,  tx: 270, ty: 75  }   // H12
  ];
  
  for (let i = 0; i < 12; i++) {
    const zodiacIdx = (ascSign + i) % 12;
    const rashi = RASHI[zodiacIdx];
    
    // Rashi number
    signsSVG += `<text x="${houseCoords[i].tx}" y="${houseCoords[i].ty + 20}" 
      fill="rgba(156,202,255,0.3)" font-family="Space Grotesk" font-size="10" 
      font-weight="600" text-anchor="middle" dominant-baseline="middle">${zodiacIdx + 1}</text>`;
    
    // Planets in this house
    const planetsInHouse = houses[i] || [];
    if (planetsInHouse.length > 0 || i === 0) {
      const labels = [];
      if (i === 0) labels.push({ text: 'Asc', color: '#ffffff' });
      planetsInHouse.forEach(p => {
        labels.push({ text: p.id, color: p.color, retro: p.isRetrograde });
      });
      
      const labelStr = labels.map(l => {
        const retroMark = l.retro ? '(R)' : '';
        return `<tspan fill="${l.color}" font-weight="700">${l.text}${retroMark}</tspan>`;
      }).join(' ');
      
      planetsSVG += `<text x="${houseCoords[i].x}" y="${houseCoords[i].y}" 
        font-family="Space Grotesk" font-size="12" text-anchor="middle" 
        dominant-baseline="middle">${labelStr}</text>`;
    }
  }

  const svg = `
    <svg viewBox="0 0 400 400" class="w-full h-full" style="filter: drop-shadow(0 0 20px rgba(255,107,0,0.08));">
      <defs>
        <linearGradient id="chartGlow-${dCode}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff6b00" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#9ccaff" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <!-- Background -->
      <rect width="400" height="400" fill="#0e0e14" rx="4"/>
      <rect x="2" y="2" width="396" height="396" fill="url(#chartGlow-${dCode})" rx="4"/>
      
      <!-- Outer square -->
      <rect x="20" y="20" width="360" height="360" fill="none" stroke="#5a4136" stroke-width="1.5" rx="2"/>
      
      <!-- Diagonals -->
      <line x1="20" y1="20" x2="380" y2="380" stroke="#5a4136" stroke-width="0.8"/>
      <line x1="20" y1="380" x2="380" y2="20" stroke="#5a4136" stroke-width="0.8"/>
      
      <!-- Inner diamond -->
      <line x1="200" y1="20" x2="20" y2="200" stroke="#5a4136" stroke-width="0.8"/>
      <line x1="20" y1="200" x2="200" y2="380" stroke="#5a4136" stroke-width="0.8"/>
      <line x1="200" y1="380" x2="380" y2="200" stroke="#5a4136" stroke-width="0.8"/>
      <line x1="380" y1="200" x2="200" y2="20" stroke="#5a4136" stroke-width="0.8"/>
      
      <!-- Content -->
      ${signsSVG}
      ${planetsSVG}
      
      <!-- Center watermark -->
      <text x="200" y="200" fill="rgba(90,65,54,0.15)" font-family="Space Grotesk" 
        font-size="56" font-weight="900" text-anchor="middle" dominant-baseline="central">${dCode}</text>
    </svg>`;
  
  container.innerHTML = svg;
}

// ─── South Indian Chart ──────────────────────────────────────

function renderSouthIndianChart(containerId, chartData, dCode) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const ascSign = chartData.ascendant ? chartData.ascendant.signIndex : 0;
  const houses = chartData.houses;
  
  // South Indian: fixed sign positions
  // PI AR TA GE
  // AQ -- -- CN
  // CP -- -- LE
  // SG SC LI VI
  const siOrder = [11, 0, 1, 2, 10, -1, -1, 3, 9, -1, -1, 4, 8, 7, 6, 5];
  const cellW = 90, cellH = 90;
  
  let cells = '';
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const idx = row * 4 + col;
      const signIdx = siOrder[idx];
      if (signIdx === -1) continue;
      
      const x = col * cellW + 10;
      const y = row * cellH + 10;
      
      const houseNum = ((signIdx - ascSign + 12) % 12);
      const isAsc = houseNum === 0;
      const planetsHere = houses[houseNum] || [];
      
      // Cell background
      cells += `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" 
        fill="${isAsc ? 'rgba(255,107,0,0.06)' : 'rgba(14,14,20,0.5)'}" 
        stroke="#5a4136" stroke-width="0.5"/>`;
      
      // Sign abbreviation
      cells += `<text x="${x + 5}" y="${y + 14}" fill="rgba(156,202,255,0.4)" 
        font-family="Space Grotesk" font-size="9" font-weight="600">${RASHI[signIdx].abbr}</text>`;
      
      // Planets
      const pTexts = planetsHere.map(p => {
        const r = p.isRetrograde ? '(R)' : '';
        return `<tspan fill="${p.color}">${p.id}${r}</tspan>`;
      });
      if (isAsc) pTexts.unshift('<tspan fill="#ff6b00" font-weight="800">Asc</tspan>');
      
      if (pTexts.length > 0) {
        // Stack if many planets
        pTexts.forEach((pt, pi) => {
          cells += `<text x="${x + cellW/2}" y="${y + 38 + pi * 16}" 
            font-family="Space Grotesk" font-size="12" font-weight="700" 
            text-anchor="middle">${pt}</text>`;
        });
      }
    }
  }
  
  // Center label
  cells += `<text x="200" y="200" fill="rgba(90,65,54,0.12)" font-family="Space Grotesk" 
    font-size="48" font-weight="900" text-anchor="middle" dominant-baseline="central">${dCode}</text>`;
  
  const svg = `
    <svg viewBox="0 0 380 380" class="w-full h-full" style="filter: drop-shadow(0 0 15px rgba(255,107,0,0.06));">
      <rect width="380" height="380" fill="#0e0e14" rx="4"/>
      ${cells}
    </svg>`;
  
  container.innerHTML = svg;
}

// ─── EXPORTS ─────────────────────────────────────────────────

window.RASHI = RASHI;
window.NAKSHATRAS = NAKSHATRAS;
window.GRAHAS = GRAHAS;
window.generateChart = generateChart;
window.generateNavamsha = generateNavamsha;
window.calculateAshtaKoota = calculateAshtaKoota;
window.checkManglik = checkManglik;
window.calculateDasha = calculateDasha;
window.renderNorthIndianChart = renderNorthIndianChart;
window.renderSouthIndianChart = renderSouthIndianChart;
