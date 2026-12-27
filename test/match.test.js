// node test/match.test.js   Checks the India pack and the spelling matcher.
const path = require('path');
globalThis.window = globalThis;
require(path.join(__dirname, '../js/match.js'));
require(path.join(__dirname, '../cultures/india.js'));
let bad = 0;
const fail = m => { bad++; console.log('FAIL', m); };
const L = {};
for (const p of CULTURES.india.prompts) {
  const l = L[p.id] = Match.build(p);
  const t = [0, 0, 0, 0, 0];
  for (const a of l.answers) {
    if (!(a.tier >= 1 && a.tier <= 5) || !a.name) fail(p.id + ' bad line ' + JSON.stringify(a));
    else t[a.tier - 1]++;
    for (const s of [a.name, ...a.also]) {
      const r = Match.match(l, s);
      if (r.answer !== a) fail(`${p.id}: "${s}" should be ${a.name}, got ${r.answer ? r.answer.name : r.status}`);
    }
  }
  for (const c of l.clashes) console.log('clash', p.id, c.join(' / '));
  console.log(p.id, l.answers.length, 'answers, by tier', t.join(' '));
}
const yes = { sweets: { 'Gulaab Jamun': 'Gulab jamun', 'jalebbi': 'Jalebi', 'rasgula': 'Rasgulla', 'kaaju katlee': 'Kaju katli', 'carrot halwa': 'Gajar halwa', 'chhenna poda': 'Chhena poda' },
  festivals: { 'deepawali': 'Diwali', 'durga pooja': 'Durga Puja', 'durga': 'Durga Puja', 'vaisaki': 'Baisakhi', 'ganesh chaturti': 'Ganesh Chaturthi', 'holi festival': 'Holi', 'shivrathri': 'Maha Shivaratri' },
  srk: { 'DDLJ': 'Dilwale Dulhania Le Jayenge', 'dilwale': 'Dilwale', 'dilwale dulhaniya le jayenge': 'Dilwale Dulhania Le Jayenge', 'don': 'Don', 'don 2': 'Don 2', 'chak de india': 'Chak De! India', 'kabhi kushi kabhi gam': 'Kabhi Khushi Kabhie Gham', 'pathan': 'Pathaan', 'the king': 'King' },
  languages: { 'tamizh': 'Tamil', 'malyalam': 'Malayalam', 'gujrathi': 'Gujarati', 'odiya': 'Odia', 'maratti': 'Marathi' },
  instruments: { 'tabala': 'Tabla', 'mrudhangam': 'Mridangam', 'sitaar': 'Sitar', 'bansoori': 'Flute', 'veenai': 'Veena' },
  dances: { 'bharatnatyam': 'Bharatanatyam', 'bharathanaatiyam': 'Bharatanatyam', 'katak': 'Kathak', 'mohiniyatam': 'Mohiniyattam', 'bihu dance': 'Bihu', 'bangra': 'Bhangra' },
  epics: { 'Lord Ram': 'Rama', 'laxmana': 'Lakshmana', 'yudhisthira': 'Yudhishthira', 'ashwathama': 'Ashwatthama', 'hanumanji': 'Hanuman', 'draupathi': 'Draupadi', 'uttar': 'Uttar', 'uttara': 'Uttara' } };
for (const p in yes) for (const s in yes[p]) { const r = Match.match(L[p], s); if (r.answer?.name !== yes[p][s]) fail(`${p}: "${s}" wanted ${yes[p][s]}, got ${r.answer?.name || r.status}`); }
const no = { sweets: ['tiramisu', 'samosa', 'brownie', 'baklava', 'naan', 'cheesecake', 'paneer', 'biryani'], festivals: ['halloween', 'thanksgiving', 'hanukkah', 'halo', 'songkran'],
  srk: ['lagaan', 'sholay', 'dangal', '3 idiots', 'dabangg', 'don 3', 'singham', 'war', 'padmaavat', 'dil chahta hai'], languages: ['english', 'german', 'korean', 'persian', 'spanish', 'thai', 'mandarin', 'italian', 'swahili', 'roman', 'french', 'japanese', 'burmese'],
  instruments: ['trumpet', 'cello', 'didgeridoo', 'harp', 'oboe', 'drum', 'kalimba'], dances: ['salsa', 'tango', 'ballet', 'flamenco', 'waltz', 'hula', 'samba', 'polka', 'folk'],
  epics: ['zeus', 'hercules', 'odysseus', 'achilles', 'thor', 'harry potter', 'akbar', 'ashoka', 'buddha', 'sage'] };
for (const p in no) for (const s of no[p]) { const r = Match.match(L[p], s); if (r.status === 'ok') fail(`${p}: "${s}" should be turned down, got ${r.answer.name}`); }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
