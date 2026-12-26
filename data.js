/* Universities and positions are real. Courses, fees, ratings, seats and enrolment are sample data. */
/* cur, inr: local currency and rupees per unit, rounded, late December 2026 */
const PLACES = {
  nz: { cur: 'NZ$', inr: 50, name: 'New Zealand', also: 'nz aotearoa auckland wellington', tz: 'Pacific/Auckland' },
  ca: { cur: 'CA$', inr: 64.8, name: 'Canada', also: 'toronto vancouver montreal', tz: 'America/Toronto' },
  ae: { cur: 'AED ', inr: 25.3, name: 'Dubai', also: 'uae united arab emirates', tz: 'Asia/Dubai' },
  uk: { cur: '£', inr: 120, name: 'United Kingdom', also: 'uk england scotland britain london manchester', tz: 'Europe/London' },
  ie: { cur: '€', inr: 99.5, name: 'Ireland', also: 'dublin cork', tz: 'Europe/Dublin' },
  de: { cur: '€', inr: 99.5, name: 'Germany', also: 'deutschland berlin munich', tz: 'Europe/Berlin' },
  au: { cur: 'A$', inr: 60.6, name: 'Australia', also: 'sydney melbourne', tz: 'Australia/Sydney' },
  sg: { cur: 'S$', inr: 71.8, name: 'Singapore', also: '', tz: 'Asia/Singapore' },
  us: { cur: 'US$', inr: 92.9, name: 'United States', also: 'usa us america new york', tz: 'America/New_York' },
};
/* [place, university, city, latitude, longitude, short name] */
const UNIS = [
  ['nz', 'University of Auckland', 'Auckland', -36.852, 174.769, 'UoA'],
  ['nz', 'University of Waikato', 'Hamilton', -37.787, 175.314, 'UoW'],
  ['nz', 'Massey University', 'Palmerston North', -40.385, 175.617, 'MU'],
  ['nz', 'Victoria University of Wellington', 'Wellington', -41.29, 174.768, 'VUW'],
  ['nz', 'University of Canterbury', 'Christchurch', -43.523, 172.582, 'UC'],
  ['nz', 'University of Otago', 'Dunedin', -45.865, 170.514, 'UO'],
  ['ca', 'University of Toronto', 'Toronto', 43.663, -79.396, 'UofT'],
  ['ca', 'York University', 'Toronto', 43.773, -79.502, 'YU'],
  ['ca', 'University of Waterloo', 'Waterloo', 43.472, -80.544, 'UW'],
  ['ca', 'McGill University', 'Montreal', 45.505, -73.577, 'McG'],
  ['ca', 'University of British Columbia', 'Vancouver', 49.261, -123.246, 'UBC'],
  ['ca', 'Simon Fraser University', 'Burnaby', 49.278, -122.92, 'SFU'],
  ['ca', 'University of Calgary', 'Calgary', 51.078, -114.13, 'UC'],
  ['ca', 'Dalhousie University', 'Halifax', 44.637, -63.591, 'DU'],
  ['ae', 'American University in Dubai', 'Media City', 25.093, 55.157, 'AUD'],
  ['ae', 'Middlesex University Dubai', 'Knowledge Park', 25.103, 55.166, 'MDX'],
  ['ae', 'Zayed University', 'Academic City', 25.1, 55.385, 'ZU'],
  ['ae', 'BITS Pilani, Dubai Campus', 'Academic City', 25.132, 55.42, 'BITS'],
  ['ae', 'University of Birmingham Dubai', 'Academic City', 25.12, 55.408, 'UoB'],
  ['uk', 'University of Manchester', 'Manchester', 53.467, -2.234, 'UoM'],
  ['uk', 'University College London', 'London', 51.525, -0.134, 'UCL'],
  ['uk', 'University of Edinburgh', 'Edinburgh', 55.944, -3.189, 'UoE'],
  ['uk', 'University of Glasgow', 'Glasgow', 55.872, -4.289, 'UofG'],
  ['uk', 'University of Leeds', 'Leeds', 53.807, -1.555, 'UoL'],
  ['uk', 'University of Bristol', 'Bristol', 51.458, -2.603, 'UoB'],
  ['ie', 'Trinity College Dublin', 'Dublin', 53.344, -6.254, 'TCD'],
  ['ie', 'University College Dublin', 'Dublin', 53.308, -6.224, 'UCD'],
  ['ie', 'Dublin City University', 'Dublin', 53.385, -6.257, 'DCU'],
  ['ie', 'University College Cork', 'Cork', 51.893, -8.492, 'UCC'],
  ['ie', 'University of Galway', 'Galway', 53.279, -9.062, 'UG'],
  ['ie', 'University of Limerick', 'Limerick', 52.674, -8.572, 'UL'],
  ['de', 'Technical University of Munich', 'Munich', 48.149, 11.568, 'TUM'],
  ['de', 'TU Dortmund', 'Dortmund', 51.493, 7.414, 'TU'],
  ['de', 'University of Mannheim', 'Mannheim', 49.483, 8.462, 'UM'],
  ['de', 'TU Berlin', 'Berlin', 52.512, 13.327, 'TU'],
  ['de', 'RWTH Aachen University', 'Aachen', 50.778, 6.078, 'RWTH'],
  ['de', 'University of Hamburg', 'Hamburg', 53.567, 9.985, 'UHH'],
  ['au', 'University of Melbourne', 'Melbourne', -37.798, 144.961, 'UniM'],
  ['au', 'Monash University', 'Melbourne', -37.911, 145.134, 'MU'],
  ['au', 'University of Sydney', 'Sydney', -33.889, 151.187, 'USyd'],
  ['au', 'UNSW Sydney', 'Sydney', -33.917, 151.231, 'UNSW'],
  ['au', 'University of Queensland', 'Brisbane', -27.497, 153.013, 'UQ'],
  ['au', 'Australian National University', 'Canberra', -35.278, 149.119, 'ANU'],
  ['au', 'University of Western Australia', 'Perth', -31.98, 115.818, 'UWA'],
  ['sg', 'National University of Singapore', 'Kent Ridge', 1.297, 103.776, 'NUS'],
  ['sg', 'Nanyang Technological University', 'Jurong West', 1.348, 103.683, 'NTU'],
  ['sg', 'Singapore Management University', 'Bras Basah', 1.296, 103.85, 'SMU'],
  ['sg', 'Singapore University of Technology and Design', 'Changi', 1.341, 103.963, 'SUTD'],
  ['us', 'New York University', 'New York', 40.73, -73.996, 'NYU'],
  ['us', 'Georgia Institute of Technology', 'Atlanta', 33.776, -84.398, 'GT'],
  ['us', 'University of Michigan', 'Ann Arbor', 42.278, -83.738, 'UM'],
  ['us', 'University of Washington', 'Seattle', 47.655, -122.308, 'UW'],
  ['us', 'University of Texas at Austin', 'Austin', 30.285, -97.734, 'UT'],
  ['us', 'University of Southern California', 'Los Angeles', 34.022, -118.285, 'USC'],
].map(([place, name, city, lat, lon, abbr], id) => ({ id, place, name, city, lat, lon, abbr }));

const COURSES = {
  uiux: { name: 'UI/UX Design', titles: ['Master of UI/UX Design', 'MA User Experience Design', 'MDes Interaction Design'], base: 50 },
  data: { name: 'Data Science', titles: ['MSc Data Science', 'Master of Data Science', 'MSc Applied Data Analytics'], base: 56 },
  cs: { name: 'Computer Science', titles: ['MSc Computer Science', 'Master of Computing', 'MSc Software Engineering'], base: 58 },
  mba: { name: 'Business (MBA)', titles: ['Master of Business Administration', 'MBA, Global Management'], base: 78 },
  fin: { name: 'Finance', titles: ['MSc Finance', 'Master of Applied Finance'], base: 64 },
  mkt: { name: 'Marketing', titles: ['MSc Marketing', 'Master of Digital Marketing'], base: 48 },
  mech: { name: 'Mechanical Engineering', titles: ['MSc Mechanical Engineering', 'Master of Engineering, Mechanical'], base: 60 },
  health: { name: 'Public Health', titles: ['Master of Public Health', 'MSc Global Health'], base: 50 },
};
const COST = { nz: 1, ca: 1.1, ae: 0.9, uk: 1.15, ie: 1, de: 0.6, au: 1.2, sg: 1.25, us: 1.45 };

const rand = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const LIST = [];
UNIS.forEach((u) => Object.entries(COURSES).forEach(([key, c], ci) => {
  const r = (n) => rand(u.id + 1, ci * 13 + n + 1);
  if (r(0) > 0.8) return;
  const total = 40 + Math.round(r(1) * 8) * 10, left = r(2) < 0.42 ? 2 + Math.floor(r(3) * 8) : 11 + Math.floor(r(3) * 24);
  const since = 2012 + Math.floor(r(4) * 14);
  LIST.push({
    id: u.id + '-' + key, uni: u, key, title: c.titles[Math.floor(r(5) * c.titles.length)],
    fee: Math.round(c.base * COST[u.place] * (0.85 + r(6) * 0.4)) * 1000, /* rupees a year */
    months: [12, 12, 16, 18, 20, 24][Math.floor(r(7) * 6)], rating: Math.round((4.9 - r(8) ** 1.7 * 3.1) * 10) / 10,
    since, enrolled: Math.round((total - left) * Math.min(6, 2027 - since) * (0.7 + r(9) * 0.5)), total, left,
  });
}));
/* The card from Mariam's wireframe, and the numbers she worked the payment plan out on */
{
  const c = LIST.find((x) => x.id === '0-uiux') || LIST[LIST.push({ id: '0-uiux', uni: UNIS[0], key: 'uiux' }) - 1];
  Object.assign(c, { title: 'Master of UI/UX Design', fee: 50000, months: 20, rating: 4.6, since: 2022, enrolled: 268, total: 60, left: 6 });
}
