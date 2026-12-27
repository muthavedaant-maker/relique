// The seven digs. lon/lat is where the landmark stands. countries: names as they appear in data/countries.json.
export const DIGS = {
  india:   { name: 'India', lon: 78, lat: 24, countries: ['India'], relic: 'A brass lota', about: 'A round water pot, used across India for drinking, washing and ritual.' },
  america: { name: 'America', lon: -96, lat: 39, countries: ['United States of America'], relic: 'A cracked bell', about: 'A bronze bell with a famous crack, after the one in Philadelphia.' },
  mexico:  { name: 'Mexico', lon: -101, lat: 22, countries: ['Mexico'], relic: 'A molcajete', about: 'A mortar of volcanic stone, for grinding chiles and salsa.' },
  china:   { name: 'China', lon: 107, lat: 34, countries: ['China'], relic: 'A blue and white vase', about: 'Porcelain painted in cobalt blue, then glazed and fired.' },
  arab:    { name: 'the Arab world', lon: 45, lat: 24, relic: 'A dallah', about: 'A long-spouted pot for serving coffee to guests.',
    countries: ['Saudi Arabia', 'Egypt', 'United Arab Emirates', 'Iraq', 'Jordan', 'Lebanon', 'Syria', 'Palestine', 'Kuwait', 'Bahrain', 'Qatar', 'Oman', 'Yemen', 'Libya', 'Tunisia', 'Algeria', 'Morocco', 'Sudan', 'Mauritania', 'Somalia', 'Djibouti', 'Comoros'] },
  nigeria: { name: 'Nigeria', lon: 8, lat: 9.6, countries: ['Nigeria'], relic: 'A talking drum', about: 'Squeeze the cords and its pitch bends like speech.' },
  italy:   { name: 'Italy', lon: 12.4, lat: 42.9, countries: ['Italy'], relic: 'An amphora', about: 'A two-handled jar that carried wine and olive oil.' }
};
export const TODAY = 'india';
export const PLAY_URL = '../';   // the game itself
