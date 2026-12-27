// node test/match.test.js   Checks the India pack and the answer matcher.
const path = require('path');
globalThis.window = globalThis;
require(path.join(__dirname, '../js/match.js'));
require(path.join(__dirname, '../cultures/india.js'));
let bad = 0, ran = 0;
const fail = m => { bad++; console.log('FAIL', m); };
const L = {};
for (const p of CULTURES.india.prompts) {
  const l = L[p.id] = Match.build(p), t = [0, 0, 0, 0, 0];
  for (const a of l.answers) {
    if (!(a.tier >= 1 && a.tier <= 5) || !a.name) { fail(p.id + ' bad line ' + JSON.stringify(a)); continue; }
    t[a.tier - 1]++;
    for (const s of [a.name, ...a.also]) { ran++;
      const r = Match.match(l, s);
      if (r.status !== 'ok') fail(`${p.id}: listed "${s}" is turned down`);
      else if (a.note && r.answer !== a) fail(`${p.id}: "${s}" should be ${a.name}, got ${r.answer.name}`);
    }
  }
  for (const c of l.clashes) console.log('clash', p.id, c.join(' / '));
  console.log(p.id.padEnd(12), String(l.exact.size).padStart(5), 'accepted names, by tier', t.join(' '));
}
// typed: expected name, or null for "any accepted answer"
const yes = {
  sweets: { 'Gulaab Jamun': 'Gulab jamun', 'jalebbi': 'Jalebi', 'rasgula': 'Rasgulla', 'kaaju katlee': 'Kaju katli', 'carrot halwa': 'Gajar halwa', 'chhenna poda': 'Chhena poda',
    'nutella dosa': 'Nutella dosa', 'nutella momos': 'Nutella momos', 'nutela dosa': null, 'nutelladosa': null, 'chocolate momo': null, 'oreo barfi': null, 'biscoff ladoo': null, 'gulab jamun cheesecake': null, 'gulab jamun ice cream': null, 'rasmalai tiramisu': null, 'rose pistachio cake': null, 'paan ice cream': null, 'masala chai brownie': null, 'jalebi cheesecake': null, 'strawberry kulfi': null, 'mango sticky barfi': 0, 'chocolate samosa': null, 'banana nutella paratha': null, 'dosa with nutella': null, 'momos stuffed with chocolate': null, 'motichoor parfait': null, 'filter coffee tiramisu': null, 'gajar halwa cupcake': null, 'thandai mousse': null, 'red velvet gulab jamun': null, 'ferrero rocher ladoo': null, 'kesar pista kulfi': null, 'tilkut': null, 'malaiyo': null, 'jigarthanda': null, 'nolen gur ice cream': null, 'avocado barfi': null },
  festivals: { 'deepawali': 'Diwali', 'durga pooja': 'Durga Puja', 'durga': 'Durga Puja', 'vaisaki': 'Baisakhi', 'ganesh chaturti': 'Ganesh Chaturthi', 'holi festival': 'Holi', 'shivrathri': 'Maha Shivaratri', 'jaipur literature festival': null, 'goa food festival': null, 'diwali in varanasi': 'Diwali', 'bastar dussehra': null, 'sangai festival': null, 'nh7 weekender': null, 'pandharpur wari': null, 'rajasthan kite festival': null, 'ladakh harvest festival': null },
  srk: { 'DDLJ': 'Dilwale Dulhania Le Jayenge', 'dilwale': 'Dilwale', 'dilwale dulhaniya le jayenge': 'Dilwale Dulhania Le Jayenge', 'dilwale dulhania': 'Dilwale Dulhania Le Jayenge', 'don': 'Don', 'don 2': 'Don 2', 'chak de india': 'Chak De! India', 'kabhi kushi kabhi gam': 'Kabhi Khushi Kabhie Gham', 'kabhi alvida': 'Kabhi Alvida Naa Kehna', 'pathan': 'Pathaan', 'the king': 'King', 'srk jawan': 'Jawan', 'jab harry': 'Jab Harry Met Sejal', 'mufasa': null },
  languages: { 'tamizh': 'Tamil', 'malyalam': 'Malayalam', 'gujrathi': 'Gujarati', 'odiya': 'Odia', 'maratti': 'Marathi', 'hinglish': null, 'tanglish': null, 'hyderabadi hindi': null, 'old tamil': null, 'sylheti': null, 'konyak': null, 'bombay hindi': null, 'indian sign language': null, 'saraiki': null, 'madurai tamil': null },
  instruments: { 'tabala': 'Tabla', 'mrudhangam': 'Mridangam', 'sitaar': 'Sitar', 'bansoori': 'Flute', 'veenai': 'Veena', 'electric sitar': null, 'electric tabla': null, 'sitar guitar': null, 'bamboo flute': 'Flute', 'hansa veena': null, 'pepa': null, 'dholak drum': 'Dholak', 'singing bowl': null },
  dances: { 'bharatnatyam': 'Bharatanatyam', 'bharathanaatiyam': 'Bharatanatyam', 'katak': 'Kathak', 'mohiniyatam': 'Mohiniyattam', 'bihu dance': 'Bihu', 'bangra': 'Bhangra', 'bhangra hip hop': null, 'kathak flamenco': null, 'bollywood jazz': null, 'nagin dance': null, 'buta kola': null, 'kathak bharatanatyam fusion': null, 'gujarati garba': 'Garba', 'dappankuthu': null },
  epics: { 'Lord Ram': 'Rama', 'laxmana': 'Lakshmana', 'yudhisthira': 'Yudhishthira', 'ashwathama': 'Ashwatthama', 'hanumanji': 'Hanuman', 'draupathi': 'Draupadi', 'uttar': 'Uttar', 'uttara': 'Uttara', 'mata sita': 'Sita', 'guru drona': 'Drona', 'bakasura': null, 'mandavi': null, 'jayadratha': 'Jayadratha', 'vrishaketu': null, 'maharathi karna': 'Karna' }
};
for (const p in yes) for (const s in yes[p]) { const want = yes[p][s]; if (want === 0) continue; ran++;
  const r = Match.match(L[p], s); if (r.status !== 'ok' || (want && r.answer.name !== want)) fail(`${p}: "${s}" wanted ${want || 'yes'}, got ${r.answer?.name || r.status}`); }
const no = {
  sweets: ['tiramisu', 'samosa', 'brownie', 'baklava', 'naan', 'cheesecake', 'paneer', 'biryani', 'nutella', 'chocolate', 'chicken barfi', 'nutella pizza', 'shoe dosa', 'car halwa', 'dosa', 'momos', 'nutella nutella', 'chocolate cake', 'strawberry cheesecake', 'plastic ladoo', 'mango', 'butter chicken', 'asdfgh', 'dosa samosa', 'sweet', 'table'],
  festivals: ['thanksgiving', 'halo', 'oktoberfest', 'coachella', 'st patricks day', 'delhi', 'food festival', 'glastonbury', 'harvest', 'monday', 'pizza', 'cinco de mayo', 'super bowl'],
  srk: ['lagaan', 'sholay', 'dangal', '3 idiots', 'dabangg', 'don 3', 'singham', 'war', 'padmaavat', 'dil chahta hai', 'titanic', 'avatar', 'gully boy', 'kabir singh', 'shah rukh khan', 'jawan pathaan'],
  languages: ['english', 'german', 'korean', 'spanish', 'thai', 'mandarin', 'italian', 'swahili', 'roman', 'japanese', 'burmese', 'klingon', 'delhi', 'python', 'russian', 'turkish', 'dutch', 'hebrew', 'indian', 'javascript'],
  instruments: ['didgeridoo', 'kalimba', 'drum', 'electric', 'spaceship', 'bamboo', 'microphone', 'table', 'balalaika', 'pizza'],
  dances: ['salsa', 'tango', 'ballet', 'flamenco', 'waltz', 'hula', 'polka', 'folk', 'hip hop', 'macarena', 'moonwalk', 'hip hop jazz', 'capoeira', 'running', 'tamil', 'pizza'],
  epics: ['zeus', 'hercules', 'odysseus', 'achilles', 'thor', 'harry potter', 'akbar', 'ashoka', 'buddha', 'sage', 'gandalf', 'batman', 'jesus', 'shah rukh khan', 'gandhi', 'john', 'michael', 'prince', 'frodo', 'loki', 'priya']
};
for (const p in no) for (const s of no[p]) { ran++; const r = Match.match(L[p], s); if (r.status === 'ok') fail(`${p}: "${s}" should be turned down, got ${r.answer.name}`); }
console.log(`${ran} checks,`, bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
