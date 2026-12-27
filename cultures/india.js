/* India pack: everything the game says or accepts for this culture.
   The game logic lives in js/ and knows nothing about India.

   Answer lines:  tier | Name | other spellings, comma separated | note shown after the answer
   tier 1 = most people say it ... tier 5 = hardly anyone does.
   EVERY TIER BELOW IS A GUESS made by hand, not measured from players.
   Ordinary spelling drift (aa/a, w/v, sh/s, th/t, double letters, small typos)
   is handled by js/match.js, so list only spellings that are really different.
   vague: words that get "be more specific". reject: wrong answers a typo check would let in. */
(window.CULTURES = window.CULTURES || {}).india = {
  id: 'india',
  name: 'India',
  // The trench, top to bottom. A simplified timeline of India, not one real site.
  layers: [
    { name: 'Today',  when: '' },
    { name: 'Mughal', when: '1526 to 1857' },
    { name: 'Chola',  when: '9th to 13th c.' },
    { name: 'Maurya', when: 'c. 322 to 185 BCE' },
    { name: 'Indus',  when: 'c. 2600 to 1900 BCE' }
  ],
  prompts: [
{
  id: 'sweets', ask: 'Name an Indian sweet or dessert', drop: ['sweet', 'mithai', 'dessert'],
  vague: ['sweet', 'mithai', 'dessert', 'pudding', 'cake'],
  answers: `
1|Gulab jamun|gulab jaman,gulab jamoon|Milk-solid dumplings, fried and soaked in syrup
1|Jalebi|jilapi,jilebi|Fermented batter piped in coils, fried and syruped
1|Laddu|ladoo,laddoo,ladu,besan ladoo,motichoor ladoo,boondi ladoo,rava ladoo|Round, and at every celebration
1|Rasgulla|rosogolla,roshogolla,rasagola|Spongy chhena balls in light syrup
1|Kheer|payasam,rice pudding,rice kheer|Rice and milk, called payasam in the south
1|Barfi|burfi,coconut barfi,pista barfi,milk barfi|Set milk fudge, cut in squares or diamonds
2|Kaju katli|kaju barfi,kaju katri,cashew barfi|Thin cashew diamonds
2|Ras malai|rossomalai|Chhena discs in saffron milk
2|Kulfi|malai kulfi,kesar kulfi,pista kulfi,mango kulfi|Dense frozen milk, no churning
2|Halwa|halva,sooji halwa,suji halwa,sheera,kesari bath,kesari,rava kesari,moong dal halwa|A whole family of cooked-down sweets
2|Gajar halwa|gajar ka halwa,carrot halwa,gajrela,gajar pak|Grated carrot cooked slowly in milk
2|Peda|pedha,penda,dharwad pedha,mathura peda|Soft rounds of cooked milk solids
2|Mysore pak|mysore paak,mysuru pak|Gram flour, ghee and sugar, from Mysuru
3|Soan papdi|sohan papdi,son papdi,patisa,soan pap|Flaky sugar threads
3|Rabri|rabdi|Milk reduced until it layers
3|Sandesh|sondesh,shondesh,jolbhora sandesh,jolbhora|Bengali pressed chhena
3|Falooda|faluda|Rose syrup, vermicelli, basil seeds and milk
3|Modak|kozhukattai,kozhukkattai,modakam|Filled dumplings linked with Ganesh Chaturthi
3|Shrikhand|matho|Strained sweet yoghurt from the west
3|Mishti doi|mitha dahi,sweet yogurt,sweet curd|Caramel-toned set yoghurt from Bengal
3|Puran poli|holige,obbattu,bobbatlu,bobbattu,oliga,poli|Flatbread with a sweet lentil filling
3|Malpua|malpoa,amalu|Syrup-dipped pancakes
3|Phirni|firni|Ground-rice pudding set in clay bowls
3|Kalakand|milk cake,ajmeri kalakand|Grainy milk cake
3|Imarti|amriti,jangiri,jaangiri,emarti|Flower-shaped, made from urad dal batter
3|Cham cham|chomchom,chum chum|Oval Bengali chhena sweet
4|Ghevar|ghewar|Honeycomb disc from Rajasthan, made for Teej
4|Basundi||Thickened sweet milk of Maharashtra and Gujarat
4|Aamras|amras,mango pulp|Mango pulp, often eaten with puri
4|Petha|agra petha|Translucent ash gourd candy from Agra
4|Balushahi|badusha,badushah|Flaky glazed rounds
4|Gujiya|karanji,kajjikayalu,ghughra,nevri,karjikai,gujia|Stuffed crescents, a Holi favourite
4|Sakkarai pongal|sweet pongal,chakkara pongal,chakkarai pongal|Jaggery rice for the harvest festival
4|Sheer khurma|sheer korma,seviyan,sewai,semiya,vermicelli kheer|Vermicelli and dates in milk, for Eid
4|Shahi tukda|shahi tukra|Fried bread in saffron milk
4|Double ka meetha||Hyderabad's bread pudding
4|Bebinca|bibinca,bebinka|Goa's layered coconut cake
4|Mohanthal|mohan thal|Gujarati gram flour fudge
4|Nankhatai|nan khatai|Eggless shortbread, long tied to Surat
4|Gajak|gazak|Winter sesame sweet of the north
4|Chikki|peanut chikki,peanut brittle,kadalai mittai,til chikki|Nut or sesame brittle set in jaggery
4|Ada pradhaman|pradhaman,palada pradhaman,palada|Kerala payasam with rice flakes
4|Adhirasam|ariselu,arisa pitha,anarsa,kajjaya,athirasam|Fried rice flour and jaggery discs
4|Pantua|ledikeni,langcha,lyangcha|Bengal's darker cousins of gulab jamun
4|Shankarpali|shakarpara,shankarpara,shakkar pare,shakarpare,shankarpale|Little fried diamonds
4|Unniyappam|unni appam,neyyappam|Small Kerala fritters of rice, banana and jaggery
4|Qubani ka meetha|khubani ka meetha,apricot dessert|Stewed apricots, Hyderabad style
5|Chhena poda|chena poda,chhenapoda|Odisha's baked, caramelised cheesecake
5|Rasabali|rasabali|Fried chhena discs in thick milk, from Kendrapara
5|Pootharekulu|putharekulu,paper sweet|Paper-thin rice sheets from Atreyapuram
5|Bal mithai|bal mitai|Kumaon fudge covered in sugar balls
5|Singori|singodi|Khoya cone in a maalu leaf, from Kumaon
5|Mihidana|mihidana|Fine golden grains from Bardhaman
5|Sitabhog|sitabhog|White rice-like sweet from Bardhaman
5|Joynagarer moa|jaynagarer moa,moa,joynagar moa|Winter ball of popped rice and date-palm jaggery
5|Patishapta|pati sapta|Rolled Bengali crepe with coconut
5|Pitha|pithe,til pitha|Rice cakes of the east and north-east
5|Chandrapuli||Half-moon coconut sweet of Bengal
5|Labanga latika|lobongo latika|Pastry parcel pinned with a clove
5|Sarpuria|sarbhaja|Cream-layer sweets of Krishnanagar
5|Khaja|puri khaja,silao khaja,kakinada kaja,kaja|Layered fried pastry
5|Sohan halwa||Hard, ghee-rich disc
5|Tirunelveli halwa|wheat halwa,godhumai halwa|Glossy slow-stirred wheat halwa
4|Bombay halwa|karachi halwa,bombay karachi halwa|Chewy, bright and made with cornflour
5|Ashoka halwa||Moong dal halwa from Thiruvaiyaru
5|Doodhpak|dudhpak|Gujarati rice and milk
5|Patoleo|patoli,patholi|Rice rolls steamed in turmeric leaves
5|Sutarfeni|sutar feni,feni|Fine coiled strands
5|Dodol||Sticky coconut and jaggery sweet made in Goa
5|Thekua|khajuria,thokwa|Bihar's wheat biscuit, offered at Chhath
5|Gavvalu||Shell-shaped sweet from Andhra
5|Boorelu|poornalu,purnalu,burelu|Lentil-filled dumplings from Andhra
5|Palkova|paalkova,srivilliputhur palkova,milk kova|Tamil Nadu's reduced milk sweet
5|Chak-hao kheer|black rice kheer,chakhao amubi|Purple black-rice pudding from Manipur
5|Parwal ki mithai|parwal sweet,potoler mishti|A candied, stuffed gourd
5|Khirmohan|kheer mohan|Odisha's chhena sweet in thickened milk
5|Mahim halwa|mahim cha halwa|Thin translucent sheets from Mumbai
5|Makkan peda|arcot makkan peda|Nut-filled sweet from Arcot
4|Boondi|bundi,meethi boondi|Little fried drops in syrup
4|Churma|choorma,churma ladoo|Crushed wheat, ghee and sugar from Rajasthan
4|Pinni|panjiri|Punjab's winter flour and ghee sweet
5|Lapsi||Broken wheat cooked in ghee
5|Kheer kadam|khirkadam,raskadam|A small rasgulla hidden in khoya
5|Chhena gaja||Odisha's fried chhena blocks`
},
{
  id: 'festivals', ask: 'Name a festival celebrated in India', drop: ['festival', 'puja', 'pooja', 'jayanti', 'day', 'mela'],
  vague: ['new year', 'harvest', 'harvest festival', 'puja', 'jayanti'],
  answers: `
1|Diwali|deepavali,divali,deepawali,festival of lights,kali puja,bandi chhor divas,lakshmi puja|Lamps for Hindus, Jains, Sikhs and some Buddhists
1|Holi|festival of colours,festival of colors,dhulandi,rangwali holi,lathmar holi,dol jatra,dol purnima|Colour at the end of winter
1|Navratri|navaratri,nauratri,sharad navratri,garba night|Nine nights
1|Raksha Bandhan|rakhi,rakhri,rakshabandhan|Sisters tie a thread on brothers' wrists
1|Eid al-Fitr|eid,eid ul fitr,ramzan eid,ramadan,ramzan|The end of Ramadan
1|Christmas|xmas,bada din,christmas eve|A national public holiday
2|Durga Puja|durgotsav,pujo,durga pujo|Kolkata's was added to UNESCO's heritage list in 2021
2|Ganesh Chaturthi|ganpati,ganeshotsav,vinayaka chaturthi,ganesha chaturthi,vinayagar chaturthi,ganapati|Ends with the idol carried to water
2|Dussehra|dasara,dusshera,vijayadashami,vijaya dashami,mysore dasara,dashain|The day Ravana's effigy burns
2|Janmashtami|krishna janmashtami,gokulashtami,dahi handi,krishna jayanti,gokulashtmi,ashtami rohini|Krishna's birthday
2|Onam|thiruvonam|Kerala's flower carpets, feast and boat races
2|Pongal|thai pongal,mattu pongal,bhogi|Tamil harvest thanksgiving
2|Baisakhi|vaisakhi,vaishakhi|Punjab's harvest, and the founding of the Khalsa
2|Eid al-Adha|bakrid,bakra eid,eid ul adha,eid al adha,eid ul zuha,bakri id|The festival of sacrifice
2|Makar Sankranti|uttarayan,sankranti,sankranthi,maghi,makara sankranti,kite festival,khichdi parv|The big day for kites
2|Lohri|lohdi|Punjabi winter bonfire
2|Maha Shivaratri|shivratri,shivaratri,mahashivratri|A night-long vigil for Shiva
2|Independence Day|15 august,swatantrata diwas|15 August
2|Republic Day|26 january,gantantra diwas|26 January
3|Ram Navami|rama navami,sri rama navami|Rama's birthday
3|Karva Chauth|karwa chauth,karva chot|A day-long fast until the moon is seen
3|Guru Nanak Jayanti|gurpurab,gurupurab,guru nanak gurpurab,guru nanak birthday,prakash parv|The birth of the first Sikh Guru
3|Ugadi|yugadi|New Year in Karnataka, Andhra Pradesh and Telangana
3|Gudi Padwa|gudhi padwa,padwa|Marathi New Year
3|Bihu|rongali bihu,bohag bihu,magh bihu,bhogali bihu,kati bihu|Assam has three a year
3|Vishu||Kerala's New Year, beginning with a lucky first sight
3|Bhai Dooj|bhai duj,bhau beej,bhai phonta,bhaiya dooj,bhai tika|Brothers and sisters, just after Diwali
3|Dhanteras|dhanatrayodashi|The day to buy metal
3|Basant Panchami|vasant panchami,saraswati puja,saraswati pooja|Yellow clothes and Saraswati
3|Chhath|chhath puja,chhat,chat puja|Bihar's prayers to the setting and rising sun
3|Good Friday||Observed nationwide
3|Easter|easter sunday|Observed by Christian communities across India
3|Muharram|ashura,moharram|Processions remember Karbala
3|Buddha Purnima|buddha jayanti,vesak,buddh purnima|The Buddha's birth
3|Hanuman Jayanti|hanuman janmotsav|Hanuman's birthday
3|Kumbh Mela|kumbh,maha kumbh,mahakumbh,ardh kumbh|Rotates between four riverside cities
3|Rath Yatra|ratha yatra,puri rath yatra,jagannath rath yatra,jagannath yatra,chariot festival|Puri's great chariots
3|Gandhi Jayanti|gandhi birthday|2 October
3|Teej|hariyali teej,hartalika teej,kajari teej|Monsoon swings and henna
3|Navroz|nowruz,nauroz,pateti,parsi new year,nowroz|The Parsi New Year
4|Mahavir Jayanti|mahavir janma kalyanak,mahaveer jayanti|The birth of the Jain teacher Mahavira
4|Milad un-Nabi|eid milad,eid e milad,mawlid,barawafat,milad un nabi,eid milad un nabi|The Prophet's birthday
4|Guru Purnima||A full moon for teachers
4|Akshaya Tritiya|akha teej,akshay tritiya|An auspicious day to buy gold
4|Poila Boishakh|pohela boishakh,bengali new year,pahela baishakh,naba barsha,poila baisakh|Bengali New Year
4|Puthandu|tamil new year,puthuvarusham,tamil puthandu|Tamil New Year
4|Pushkar Mela|pushkar fair,pushkar camel fair,pushkar|The camel fair of Rajasthan
4|Hornbill Festival|hornbill|Nagaland's ten December days
4|Thaipusam|thai poosam,thaipoosam|Kavadi carried for Murugan
4|Thrissur Pooram|pooram,trichur pooram|Elephants and drums in Kerala
4|Hola Mohalla|holla mohalla,hola|Sikh martial display at Anandpur Sahib
4|Losar|tibetan new year,ladakhi new year|New Year in Ladakh, Sikkim and Arunachal
4|Paryushan|paryushana,samvatsari,das lakshana,daslakshan|Jain days of fasting and forgiveness
4|Gangaur|gangour,gauri tritiya|Rajasthan's festival of Gauri
4|Ayudha Puja|ayudha pooja,shastra puja|Tools, books and vehicles are honoured
4|Vishwakarma Puja|vishvakarma puja,biswakarma puja,vishwakarma jayanti|For the divine architect
4|Bathukamma|batukamma|Telangana's stacks of flowers
4|Goa Carnival|carnival,goan carnival,carnaval,intruz|Days of floats before Lent
4|Tulsi Vivah|tulasi vivaha,tulsi vivaha|The holy basil is married off
4|Govardhan Puja|annakut,govardhan,annakoot|A mountain of food
4|Naga Panchami|nag panchami,nagpanchami|Reverence for snakes
4|Karthigai Deepam|karthika deepam,kartika deepam|Tamil festival of lamps
4|Shab-e-Barat|shab e barat,shabe barat|A night of prayer
5|Cheti Chand|jhulelal jayanti|Sindhi New Year
5|Nuakhai|nuakhai juhar|Western Odisha eats the new rice
5|Hemis|hemis tsechu,hemis festival|Masked dance at a Ladakh monastery
5|Pola|bail pola,bendur|A day of rest and paint for bullocks
5|Raja Parba|raja,rajo,mithuna sankranti,raja sankranti|Odisha's celebration of womanhood and monsoon
5|Sarhul||Jharkhand's sal-blossom spring festival
5|Karam|karma puja,karma,karam puja|Harvest festival around a branch of the karam tree
5|Wangala|100 drums,hundred drums|The Garo hundred-drum harvest
5|Chapchar Kut|chapchar|Mizoram's spring festival
5|Losoong|losoong,namsoong|Sikkim's harvest New Year
5|Saga Dawa|saga dawa|Sikkim's holiest Buddhist month
5|Dree||Apatani farming festival in Arunachal
5|Ziro|ziro music festival|Open-air music in Arunachal's Ziro valley
5|Torgya||Three days at Tawang monastery
5|Moatsu|moatsu mong|Ao Naga festival after sowing
5|Sekrenyi||Angami Naga purification festival
5|Lai Haraoba||Manipur's festival for the old gods
5|Yaoshang|yaosang|Manipur's five-day Holi season
5|Nongkrem|nongkrem dance,ka pomblang nongkrem|Khasi thanksgiving near Shillong
5|Behdienkhlam||Jaintia festival to chase away plague
5|Tusu|tusu parab|Harvest songs in Jharkhand and Bengal
5|Bonalu||Telangana's pots carried for Mahakali
5|Attukal Pongala|attukal|A huge gathering of women in Thiruvananthapuram
5|Theyyam|kaliyattam|North Kerala's ritual season
5|Monti Fest|monthi fest,nativity feast|Mangalorean Catholics bless the new crop
5|São João|sao joao,san joao|Goans jump into wells
5|Phool Walon Ki Sair|phoolwalon ki sair|Delhi's shared Hindu and Muslim flower procession
5|Harela||Kumaon sows and blesses green shoots
5|Phool Dei|phuldei,phooldei|Children lay spring flowers on doorsteps
5|Jitiya|jivitputrika,jiutiya|Mothers fast for their children
5|Shigmo|shigmotsav|Goa's spring parades
5|Kambala||Buffalo races of coastal Karnataka
5|Jallikattu|manju virattu|Tamil bull-taming at Pongal
5|Snana Yatra|snana purnima,deva snana purnima|Puri's deities take a bath
5|Kojagiri|sharad purnima,kojagari,kojagara,kojagari lakshmi puja|Moonlit milk in autumn
5|Ambubachi|ambubachi mela|Yearly gathering at Kamakhya in Assam
5|Khordad Sal|khordad sal|Parsis mark the birth of Zoroaster
4|Kartik Purnima|dev deepavali,dev diwali,kartika purnima|Varanasi's steps lit with lamps
4|Children's Day|childrens day,bal diwas|14 November, Nehru's birthday
4|Teachers' Day|teachers day,teacher's day|5 September
4|Ambedkar Jayanti|bhim jayanti|14 April
5|Pitru Paksha|shraadh,shradh|A fortnight for ancestors
5|Ahoi Ashtami||Mothers fast until the stars appear
5|Vaikuntha Ekadashi|vaikunta ekadasi,mukkoti ekadashi|Temples open a special doorway
5|Radha Ashtami|radhashtami|Radha's birthday
5|Ratha Saptami|rathasapthami|For the sun`
},
{
  id: 'srk', ask: 'Name a film Shah Rukh Khan appears in', drop: ['film', 'movie'],
  vague: ['kabhi', 'dil'],
  answers: `
1|Dilwale Dulhania Le Jayenge|ddlj|1995
1|Kuch Kuch Hota Hai|kkhh|1998
1|Kabhi Khushi Kabhie Gham|k3g,kkkg,kabhi khushi|2001
1|Om Shanti Om|oso|2007
1|Pathaan|pathan|2023
1|Jawan||2023
2|My Name Is Khan|mnik|2010
2|Chennai Express||2013
2|Kal Ho Naa Ho|khnh|2003
2|Devdas||2002
2|Chak De! India|chak de|2007
2|Main Hoon Na|mhn|2004
2|Veer-Zaara|veer zara|2004
2|Don|don the chase begins again,don 1|2006
2|Don 2||2011
2|Swades|swadesh|2004
2|Rab Ne Bana Di Jodi|rnbdj,rab ne|2008
2|Mohabbatein|mohabbatain|2000
2|Dil To Pagal Hai|dtph|1997
2|Dunki||2023
3|Baazigar|bazigar|1993
3|Darr||1993
3|Karan Arjun||1995
3|Dil Se|dil se..|1998
3|Pardes||1997
3|Kabhi Alvida Naa Kehna|kank|2006
3|Happy New Year|hny|2014
3|Dilwale||2015
3|Raees|rais|2017
3|Dear Zindagi||2016
3|Jab Tak Hai Jaan|jthj|2012
3|Ra.One|ra one,raone|2011
3|Zero||2018
3|Fan||2016
3|Chalte Chalte||2003
3|Jab Harry Met Sejal|jhms|2017
3|Baadshah|badshah|1999
3|King||2026
4|Deewana||1992, his first release in cinemas
4|Josh||2000
4|Paheli||2005
4|Asoka|ashoka|2001
4|Koyla||1997
4|Yes Boss||1997
4|Kabhi Haan Kabhi Naa|khkn|1994
4|Raju Ban Gaya Gentleman|raju ban gaya|1992
4|Duplicate||1998
4|Anjaam|anjam|1994
4|Phir Bhi Dil Hai Hindustani|pbdhh|2000
4|Hum Tumhare Hain Sanam|hthsanam|2002
4|Ae Dil Hai Mushkil|adhm|2016, guest role
4|Brahmāstra|brahmastra,brahmastra part one shiva,brahmastra part one|2022, guest role
4|Tiger 3||2023, guest role
4|Laal Singh Chaddha|lal singh chadha|2022, guest role
4|Billu|billu barber|2009
4|Bhoothnath||2008, guest role
4|Tubelight||2017, guest role
4|Hey Ram||2000
4|Kaal||2005, guest role
4|Heyy Babyy|hey baby|2007, guest role
4|Luck by Chance||2009, guest role
4|Rocketry|rocketry the nambi effect|2022, guest role
5|One 2 Ka 4|one two ka four,1 2 ka 4|2001
5|Chamatkar||1992
5|Trimurti||1995
5|Ram Jaane||1995
5|Chaahat|chahat|1996
5|English Babu Desi Mem||1996
5|Guddu||1995
5|Oh Darling! Yeh Hai India!|oh darling yeh hai india|1995
5|Zamaana Deewana|zamana deewana|1995
5|King Uncle||1993
5|Maya Memsaab|maya memsahib,maya|1993
5|Dil Aashna Hai||1992
5|Pehla Nasha||1993, guest role
5|Army||1996, guest role
5|Dushman Duniya Ka||1996, guest role
5|Gudgudee||1997, guest role
5|Achanak||1998, guest role
5|Har Dil Jo Pyar Karega|hdjpk|2000, guest role
5|Gaja Gamini||2000, guest role
5|Shakti: The Power|shakti,shakti the power|2002
5|Saathiya||2002, guest role
5|Yeh Lamhe Judaai Ke||2004
5|Kuchh Meetha Ho Jaye|kuch meetha ho jaye|2005, guest role
5|Silsiilay|silsilay|2005, guest role
5|Alag||2006, guest role
5|I See You||2006, guest role
5|Krazzy 4|crazy 4,krazzy four|2008, guest role
5|Shaurya||2008, voice only
5|Kismat Konnection|kismat connection|2008, voice only
5|Dulha Mil Gaya||2010, guest role
5|Shahrukh Bola Khoobsurat Hai Tu||2010, guest role
5|Love Breakups Zindagi||2011, guest role
5|Always Kabhi Kabhi||2011, guest role
5|Bombay Talkies||2013, guest role
5|Bhoothnath Returns||2014, guest role
5|The Zoya Factor|zoya factor|2019, voice only`
},
{
  id: 'languages', ask: 'Name a language spoken in India, apart from English', drop: ['language', 'bhasha'],
  reject: ['mandarin'],
  vague: ['dravidian', 'adivasi', 'tribal', 'naga'],
  answers: `
1|Hindi||More than 500 million first-language speakers in the 2011 census
1|Tamil|tamizh,thamizh|Named a classical language of India in 2004
1|Punjabi|panjabi|Written in Gurmukhi on the Indian side
1|Bengali|bangla|India's second largest by first-language speakers
1|Gujarati|gujrati,gujju|About 55 million speakers in the 2011 census
1|Telugu|telegu|About 81 million speakers in the 2011 census
2|Urdu||Grew up around Delhi and the Deccan
2|Marathi||About 83 million speakers in the 2011 census
2|Malayalam|malayali|A name that reads the same both ways
2|Kannada|kannad,canarese|Inscriptions go back about 1,500 years
2|Sanskrit||24,821 people gave it as their first language in 2011
3|Odia|oriya|Named a classical language in 2014
3|Assamese|asamiya,axomiya,ahomiya|The main language of the Brahmaputra valley
3|Kashmiri|koshur|Speakers call it Koshur
3|Konkani||Written in at least five scripts
3|Bhojpuri||Travelled to Fiji, Mauritius and the Caribbean
3|Sindhi||Recognised with no state of its own
3|Nepali|gorkhali|An official language of Sikkim
3|Rajasthani||An umbrella for Marwari, Mewari and others
4|Maithili||Language of the poet Vidyapati
4|Marwari||From the Jodhpur region
4|Tulu||Coastal Karnataka
4|Manipuri|meitei,meiteilon,meeteilon|Has its own script, Meitei Mayek
4|Dogri||The Jammu region
4|Santali|santhali,santal|Its Ol Chiki script was made in the 1920s
4|Haryanvi|haryanavi|The speech of Haryana
4|Awadhi|avadhi|The language of the Ramcharitmanas
4|Magahi|magadhi|Southern Bihar
4|Bodo|boro|One of Assam's official languages
4|Kutchi|kachchhi,kachchi,kutchhi|The Kutch region of Gujarat
4|Mizo|lushai,duhlian|Mizoram
4|Khasi||Related to Khmer, not to Hindi
4|Pali||The language of early Buddhist scripture
4|Prakrit|prakrits|Everyday speech of ancient India
4|Hindustani|hindusthani,hinglish|The common ground of Hindi and Urdu
4|Braj|braj bhasha,brij,brij bhasha,brijbhasha,brajbhasha|Krishna poetry
4|Chhattisgarhi|chattisgarhi|Central India
4|Garhwali|gadhwali|Uttarakhand hills
4|Kumaoni|kumauni|Uttarakhand hills
5|Kodava|kodava takk,coorgi,kodagu|Kodagu, in Karnataka
5|Bhili|bhilodi|Over 10 million speakers in the 2011 census
5|Gondi||A Dravidian language of central India
5|Kurukh|oraon,kurux|A Dravidian language of Jharkhand
5|Garo||Meghalaya's Garo Hills
5|Ho||Has its own script, Warang Citi
5|Mundari||Jharkhand
5|Kokborok|tripuri,kok borok|Tripura
5|Khandeshi|ahirani|Northern Maharashtra
5|Kui||Odisha
5|Khond|kondh,kuvi|Odisha
5|Halbi|halabi|Bastar
5|Korku||Madhya Pradesh and Maharashtra
5|Mising|mishing,miri|Assam
5|Karbi|mikir|Assam
5|Koya||A Dravidian language near the Godavari
5|Ao||Nagaland
5|Sora|savara|Southern Odisha
5|Konyak||Nagaland
5|Kharia||Jharkhand
5|Malto|paharia|Rajmahal hills
5|Nyishi|nissi,nishi|Arunachal Pradesh
5|Adi||Arunachal Pradesh
5|Apatani||Ziro valley, Arunachal Pradesh
5|Thadou|thado,kuki|Manipur
5|Chakma||Mizoram and Tripura
5|Lotha||Nagaland
5|Rabha||Assam
5|Tangkhul||Manipur
5|Angami|tenyidie|Nagaland
5|Phom||Nagaland
5|Kolami||A Dravidian language of the Deccan
5|Dimasa||Assam
5|Ladakhi|bhoti|Ladakh
5|Sumi|sema|Nagaland
5|Nagamese||A Naga and Assamese contact language
5|Sikkimese|bhutia,denjongke|Sikkim
5|Lepcha|rong|Sikkim and Darjeeling
5|Toda||A small Nilgiri community
5|Badaga||The Nilgiris
5|Irula||The Nilgiris
5|Beary|beary bashe,byari|Coastal Karnataka
5|Saurashtra|sourashtra,saurashtri|Weavers' language around Madurai
5|Mewari||The Udaipur region
5|Bundeli|bundelkhandi|Bundelkhand
5|Bagheli||Eastern Madhya Pradesh
5|Malvi|malwi|The Malwa region
5|Pahari|kangri,mandeali|Hill speech of Himachal and beyond
5|Kinnauri||Himachal Pradesh
5|Nagpuri|sadri,sadani|Jharkhand
5|Sambalpuri|kosli|Western Odisha
5|Kamtapuri|rajbanshi,rajbangsi,rangpuri|North Bengal
5|Bishnupriya|bishnupriya manipuri|Assam and Tripura
5|Nicobarese|car nicobarese|Nicobar Islands
5|Great Andamanese|andamanese|Andaman Islands
5|Onge||Little Andaman
5|Jarawa||Andaman Islands
5|Sentinelese||North Sentinel Island, and unknown to outsiders
5|Dakhni|deccani,dakhani,hyderabadi|The Deccan's own Urdu
5|Kurmali|kudmali,kudmali thar|Jharkhand and West Bengal
5|Angika||Eastern Bihar
5|Varhadi||Vidarbha
5|Tibetan||Spoken in Ladakh, Dharamshala and other settlements`
},
{
  id: 'instruments', ask: 'Name an instrument used in Indian music', drop: ['instrument'],
  vague: ['drum', 'drums', 'string', 'horn', 'pipe'],
  answers: `
1|Sitar||Long-necked, with strings that ring in sympathy
1|Tabla|tablas,tabala|A pair of hand drums
1|Flute|bansuri,bansri,basuri,murli,bamboo flute,venu,pullanguzhal|The bamboo bansuri, linked with Krishna
1|Dhol|dhool,punjabi dhol|The double-headed drum of bhangra
2|Harmonium|peti,baja|Came from Europe and stayed
2|Veena|vina,veenai,saraswati veena|The instrument Saraswati holds
2|Dholak|dholki,naal,dholkis|Every family wedding has one
2|Violin|behala,fiddle|Played seated in Carnatic music
2|Mridangam|mridang,mrudangam|The main drum of Carnatic music
2|Sarod|sarode|Fretless, with a steel fingerboard
2|Shehnai|shenai,shahnai,sanai|Heard at weddings, made famous by Bismillah Khan
2|Tanpura|tambura,tamboura,thambura|The drone behind the singer
3|Santoor|santur|Hammered strings from Kashmir
3|Sarangi||Bowed, and said to be closest to the voice
3|Ghungroo|ghungru,ankle bells,salangai,ghunghroo|Dancers' ankle bells
3|Manjira|manjeera,taal,jhanj,khartal cymbals,cymbals,talam,jhal|Small hand cymbals
3|Ektara|iktara,ek tara,gopichand|One string, and the Bauls of Bengal
3|Been|pungi,snake charmer,snake charmer flute|The snake charmer's pipe
3|Ghatam|ghattam,matka,clay pot,matkam|A clay pot played with the fingers
3|Pakhawaj|pakhavaj|The deep drum of dhrupad
3|Damru|damaru|Shiva's hourglass drum
3|Nadaswaram|nagaswaram,nadhaswaram,nathaswaram|A very loud temple wind instrument
3|Conch|shankh,shankha,sankha,sangu,conch shell|Blown at the start of worship
3|Guitar|slide guitar,mohan veena,electric guitar|Reworked as the slide-played Mohan veena
3|Tumbi|toombi|The high single-string riff of bhangra
3|Bell|ghanti,ghanta,temple bell|Rung in worship
3|Tambourine|daf,dafli,duff,daff,duf,dhapli|The dafli of many Bollywood songs
4|Thavil|tavil,thavul|The drum that partners the nadaswaram
4|Kanjira|khanjira,ganjira,kanjeera|A tiny Carnatic frame drum
4|Chenda|chande,chende|Kerala's upright temple drum
4|Dilruba||Bowed and fretted, used in Sikh kirtan
4|Esraj|israj|The bowed voice of Tagore's songs
4|Rabab|rubab,rebab,rabaab|Played by Guru Nanak's companion Mardana
4|Taus|mayuri veena,mayuri,peacock veena|Shaped like a peacock
4|Rudra veena|rudra vina|The low, ancient-sounding veena of dhrupad
4|Vichitra veena|vichitra vina|Played with a glass slide
4|Chitravina|gottuvadhyam,gotuvadyam,chitra veena|A fretless Carnatic slide instrument
4|Surbahar|sur bahar|A bass sitar
4|Swarmandal|swar mandal,surmandal|The singer's small harp
4|Jal tarang|jaltarang,jalatarangam|Tuned bowls of water
4|Morsing|morchang,murchang,jaw harp,mursing,morchung|A jaw harp
4|Nagara|nagada,naqqara,nagadha,naggara|Great kettle drums
4|Chimta||Jingling tongs of Punjab
4|Algoza|alghoza,jodi pawa,algoja|Two flutes in one mouth
4|Udukkai|udukku,udukai,edakka,idakka|Waisted drums of the south
4|Parai|thappu,tappu,parai attam,dappu,halgi|One of the oldest Tamil drums
4|Bulbul tarang|banjo,indian banjo,benju|Typewriter keys over strings
4|Khol|mrindanga,khole,sri khol|The clay drum of Bengali kirtan
4|Dotara|dotar,dotora|Folk lute of Bengal and Assam
4|Khartal|khadtal,castanets,chiplya,kartaal|Wooden clappers of Rajasthan
4|Ravanahatha|ravanhatta,ravanastron,ravanhatha|Rajasthani fiddle, named after Ravana
4|Tasha|tasa,tasha drum|The sharp half of dhol-tasha
4|Shruti box|sruti box,surpeti,sur peti|A bellows drone
4|Keyboard|synthesizer,synth,piano|Every film studio since the 1980s
4|Saxophone|sax|Kadri Gopalnath made it Carnatic
4|Mandolin|mandolins|U. Srinivas took it into Carnatic music
4|Clarinet||Played in Carnatic music and wedding bands
5|Kombu|kompu,kombu horn|The C-shaped horn of Kerala
5|Pena||Manipur's one-string fiddle
5|Pepa|pepa horn,mohor xingor pepa|Buffalo-horn pipe of Bihu
5|Gogona|gagana|Bamboo jaw harp of Bihu
5|Kamaicha|kamayacha,kamancha|Bowed lute of the Manganiyars
5|Sarinda|sarinda|Bowed folk instrument of the east
5|Urumi|urumee,urumi melam|A drum that growls
5|Pambai||A paired Tamil drum
5|Sambal|sambhal|Paired drums of Maharashtra
5|Tutari|tutari horn,turahi,turhi|Curved ceremonial horn of Maharashtra
5|Karnal|karnal horn|A long Himalayan trumpet
5|Ransingha|narsingha,ransinga,narsinga,ranasingha|S-shaped hill trumpet
5|Tungna|tungna|Himalayan four-string lute
5|Dungchen|radung,dung chen|Monastery long horn, several metres long
5|Tangmuri||Khasi shawm of Meghalaya
5|Duitara||Khasi plucked lute
5|Villu|villu paatu,onavillu,villadi vadyam|A musical bow
5|Pulluvan veena|pulluvan kudam,pulluvan pattu|Kerala's snake-song instruments
5|Elathalam|ilathalam|Heavy Kerala cymbals
5|Kuzhal|kurumkuzhal,kurum kuzhal|Kerala's short pipe
5|Mukhavina|mukhaveena|A small southern reed pipe
5|Maddale|maddalam,shuddha maddalam|Drums of Yakshagana and Kathakali
5|Madal|madol|Hand drum of the eastern hills
5|Tamak|tamak drum|The Santal kettle drum
5|Dhamsa||Booming drum of Chhau dance
5|Dhak|dhaak|The sound of Durga Puja
5|Bhapang|bhapang|A plucked drum from Mewat
5|Dubki|dimdi,dimri,dapki|Small folk frame drum
5|Gubguba|khamak,ananda lahari,anandalahari,gopi yantra|A Baul's string pulled through a drum
5|Tar shehnai|tar shehnai|A bowed string with a gramophone-style horn
5|Sursingar|sur singar|A deeper relative of the sarod
5|Bugchu|bughchu,bugdu|Punjabi talking-drum toy of bhangra
5|Sapp|saap,sapp kato,kato|Clacking bhangra props of Punjab
5|Ghumot|ghumat|Goan clay drum
5|Tumbak|tumbaknari,tumbaknaer|Goblet drum of Kashmir
5|Saz-e-Kashmir|saz e kashmir,saaz|Kashmiri spike fiddle
5|Panchamukha vadyam|panchamukha vadyam,kudamuzha,panchamukha vadya,kudamula|A five-faced temple drum`
},
{
  id: 'dances', ask: 'Name an Indian dance form', drop: ['dance', 'nritya', 'folk', 'naach', 'dancing'],
  reject: ['tango'],
  vague: ['classical', 'folk', 'folk dance', 'classical dance', 'stick dance'],
  answers: `
1|Bharatanatyam|bharatnatyam,bharat natyam,bharathanatyam|From the temples of Tamil Nadu
1|Kathak||Storytellers' dance, all spins and footwork
1|Bhangra||Punjab's harvest dance, now worldwide
1|Garba|raas garba|Circles of clapping at Navratri
1|Bollywood|bollywood dance,filmi|A mixture of nearly everything on this list
2|Kathakali||Kerala's painted-face dance drama
2|Kuchipudi|kuchupudi|Named after a village in Andhra Pradesh
2|Odissi|orissi|Odisha, and its three-bend pose
2|Dandiya|dandiya raas,dandiya ras,raas,dandia|Two sticks each
2|Giddha|gidda|Punjabi women's dance with sung couplets
3|Mohiniyattam|mohiniattam,mohini attam|Kerala's swaying solo classical dance
3|Manipuri|manipuri raas,ras lila,raslila,raas lila,rasleela|Drum-shaped skirts and soft steps
3|Lavani|lavni|Maharashtra, set to the dholki
3|Ghoomar|ghumar|Rajasthan's twirling skirts
3|Bihu|bihu dance|Assam's spring dance
3|Sattriya|satriya,sattriya nritya|From Assam's monasteries, recognised as classical in 2000
3|Chhau|chau,chhou,purulia chhau,mayurbhanj chhau,seraikella chhau|Masks and martial leaps of the east
3|Kalbelia|kalbeliya,snake dance,sapera|Black swirling skirts of Rajasthan
4|Yakshagana||All-night theatre of coastal Karnataka
4|Bamboo dance|cheraw|Mizoram's cheraw, stepped between clapping poles
4|Koli|koli dance,fisherman dance|Fisherfolk of the Konkan coast
4|Kolattam|kollatam,kolata,kolatam|Stick dance of the south
4|Theyyam|theyyattam,teyyam|The dancer becomes the deity
4|Tamasha||Marathi folk theatre
4|Nautanki||North India's operatic street theatre
4|Kummi|kummi adi|Tamil women clap in a ring
4|Karakattam|karagam,karagattam|Dancing with a pot on the head
4|Oppana||Malabar Muslim bridal song and dance
4|Thiruvathira|thiruvathirakali,kaikottikali,thiruvathirakkali|Kerala women around a lamp
4|Rouf|ruf,rauf|Kashmiri women in linked rows
4|Lezim|lazim,lezhim|Jingling exercise dance of Maharashtra
4|Sambalpuri|dalkhai|Western Odisha
4|Jhumar|jhumair,jhoomar,jhumur,jhumoor,janani jhumar|Circle dances of several states
4|Bhavai|bhavai dance|Pots stacked on the head, in Rajasthan
4|Santhali|santali,santhal|The Santal people's line dances
4|Lambadi|banjara,lambada|The Banjara community's mirror-work dance
4|Sammi||Punjabi women's dance
4|Puli kali|pulikali,tiger dance,puliyattam,huli vesha,hulivesha,pilivesha|Dancers painted as tigers
4|Dollu kunitha|dollu,kunitha|Karnataka drummers in formation
4|Chhapeli|chapeli,chholiya,choliya,chholia,sword dance|Kumaon
5|Koodiyattam|kutiyattam,kudiyattam|Sanskrit theatre, recognised by UNESCO
5|Ottamthullal|ottan thullal,ottam thullal,thullal|Satirical Kerala solo
5|Perini Shivatandavam|perini,perini thandavam,perini sivatandavam|A warriors' dance from Telangana
5|Bhamakalapam||Kuchipudi's story of Satyabhama
5|Vilasini Natyam|andhra natyam,vilasini|Revived temple dance of the Telugu country
5|Dhimsa|dimsa|Araku valley
5|Mayilattam|mayil attam,peacock dance,mayilaattam|Peacock costume dance
5|Oyilattam|oyil attam|Tamil men with coloured scarves
5|Poikkal kuthirai|poikal kudhirai,puravaiattam,dummy horse,kacchi ghodi,kachhi ghodi|The dummy-horse dance
5|Paraiattam|parai attam,parai|Danced with the parai drum
5|Kavadi|kavadi attam|Carried for Murugan
5|Therukoothu|koothu,theru koothu,terukuttu|Tamil street theatre
5|Silambattam|silambam,kai silambattam|Tamil stick art and dance
5|Gotipua|goti pua|Young acrobatic dancers of Odisha
5|Ghumura|ghumara|Drum dance of Kalahandi
5|Paika|painka,paika akhada|Warrior dance of Odisha and Jharkhand
5|Dhalo||Goan women's winter dance
5|Fugdi|phugdi,fugadi|Whirling in pairs, in Goa and Konkan
5|Dekhni|dekni,dakni|Goan song and dance
5|Mando||Goan song and dance
5|Shigmo|shigmo,ghode modni|Goa's spring dances
5|Tippani|tippani juriun|Gujarati floor-beating work dance
5|Chari|chari dance|Rajasthani dance with lit brass pots
5|Terah taali|terahtaali,terataali,tertali,terah tali|Thirteen cymbals tied to the body
5|Panthi||Satnami dance of Chhattisgarh
5|Raut Nacha|rawat nacha,raut nach|Cowherds of Chhattisgarh
5|Pandavani|pandwani|Mahabharata, sung and acted by one performer
5|Karma|karam|Named after a sacred tree
5|Saila|saila dance|Harvest stick dance of central India
5|Gaur Maria|bison horn,gaur dance,bison horn maria|The bison-horn dance of Bastar
5|Matki|matki dance|Malwa
5|Bagurumba||The Bodo butterfly dance
5|Hojagiri||Tripura, balancing on pitchers
5|Wangala||Garo dance of a hundred drums
5|Nongkrem|shad nongkrem|Khasi dance of Meghalaya
5|Shad Suk Mynsiem|ka shad suk mynsiem|The Khasi dance of joyful hearts
5|Laho||Jaintia dance of Meghalaya
5|Pung Cholom|pung cholam|Manipuri drummers who leap
5|Thang Ta|thangta|Manipuri sword and spear art
5|Lai Haraoba|lai haraoba|Manipur's ritual dance
5|Khuallam||Mizo dance for guests
5|Cham|chham,chaam,yak chaam,mask dance,singhi chham|Masked monastery dance of the Himalaya
5|Ponung||Adi dance of Arunachal Pradesh
5|Maruni||Nepali dance of Sikkim and Darjeeling
5|Nati|naati,kullu nati|Himachal's slow chain dance
5|Kinnauri|kayang|Himachal's high valleys
5|Dumhal||Kashmir's Rauf men in tall caps
5|Kud||Jammu's night dance for local deities
5|Jhora||Linked-arm hill dance of Uttarakhand
5|Langvir|langvir nritya|Acrobatics on a pole, from Tehri
5|Gambhira||Malda, West Bengal
5|Gaudiya Nritya|gaudiya|Bengal's reconstructed classical style
5|Jatra|yatra|Travelling theatre of Bengal and Odisha
5|Bidesia|bidesiya|Bihar's theatre of migration
5|Jat-Jatin|jata jatin,jat jatin|A couple's story from Mithila
5|Domkach|domkach|Wedding dance of Bihar and Jharkhand
5|Margamkali|margam kali|Kerala's St Thomas Christians
5|Duffmuttu|daff muttu,dafmuttu,aravanamuttu,arabana muttu|Malabar frame-drum dance
5|Kolkali|kolkkali|Malabar stick dance
5|Bhand Pather|band pather,bhand|Kashmir's satirical theatre
5|Siddi Dhamal|dhamal,siddi goma,sidi dhamal|Gujarat's Afro-Indian Siddi community
5|Malwai Giddha|malwai gidda|Punjabi men's giddha
5|Luddi||A victory dance of Punjab
5|Tandava|tandav,shiva tandava,thandavam|Shiva's cosmic dance`
},
{
  id: 'epics', ask: 'Name a character from the Ramayana or Mahabharata', drop: ['lord', 'sri', 'shri', 'king', 'maharishi', 'queen', 'devi'],
  vague: ['god', 'sage', 'rishi', 'vanara', 'rakshasa', 'pandava', 'pandavas', 'kaurava', 'kauravas'],
  answers: `
1|Rama|ram,ramachandra,raghava|Prince of Ayodhya
1|Sita|seeta,janaki,vaidehi,maithili|Found in a furrow by King Janaka
1|Krishna|krsna,vasudeva krishna,govinda,kanha|Arjuna's charioteer
1|Hanuman|hanumaan,anjaneya,bajrang bali,maruti,bajrangbali|Leapt across the sea to Lanka
1|Arjuna|arjun,partha,dhananjaya|The archer who hesitates before the war
1|Ravana|ravan,dashanan,raavan|The ten-headed king of Lanka
2|Lakshmana|laxman,lakshman,luxman|Rama's brother in exile
2|Draupadi|panchali,dropadi|Born from fire
2|Bhima|bheem,bhim,bhimsena|The Pandava with the mace
2|Yudhishthira|yudhisthir,yudhishtir,yudhishtira,dharmaraja,dharmaraj,yudhishthir|He staked everything on dice
2|Karna|karn,radheya|Born with armour
2|Duryodhana|duryodhan,suyodhana|Eldest of the hundred Kauravas
2|Bhishma|bhishm,devavrata,bhishma pitamah|Chose the hour of his own death
2|Bharata|bharat|Ruled with Rama's sandals on the throne
3|Nakula|nakul|One of the twins, skilled with horses
3|Sahadeva|sahadev|One of the twins
3|Drona|dronacharya,dron|Teacher of both sides
3|Kunti|pritha|Mother of the eldest Pandavas
3|Dhritarashtra|dhritrashtra,dhrtarashtra,dritarashtra|The blind king
3|Shakuni|sakuni|The one with the dice
3|Dasharatha|dasharath,dashrath,dasaratha|Rama's father
3|Kaikeyi|kaikayi,kaikei|Called in two promises
3|Abhimanyu||Knew the way in, but not the way out
3|Vibhishana|vibhishan,vibheeshana,bibhishan|Ravana's brother, who changed sides
3|Kumbhakarna|kumbhakaran,kumbhkaran,kumbakarna|Slept for months at a time
3|Sugriva|sugreeva,sugreev,sugriv|King of the vanaras
3|Jatayu|jatayuvu|The bird who fought for Sita
3|Shurpanakha|surpanakha,shoorpanakha,supnakha|Ravana's sister
3|Shatrughna|shatrughan,satrughna,shatrugna|Lakshmana's twin
3|Dushasana|dushasan,duhshasana,dussasana|Tried to pull away an endless sari
3|Gandhari||Blindfolded herself for life
3|Ganesha|ganesh,ganapati|Wrote the Mahabharata down, by tradition
4|Vyasa|vyas,ved vyas,veda vyasa,vedavyasa,krishna dvaipayana|Author, and a character too
4|Valmiki|balmiki|Author, and shelter for Sita
4|Meghnad|indrajit,indrajeet,meghanada,meghnath|Ravana's son, who once beat Indra
4|Eklavya|ekalavya|Gave his thumb
4|Ashwatthama|ashwathama,ashvatthama,aswathama|Cursed to wander
4|Balarama|balram,balaram,baladeva|Krishna's elder brother
4|Vidura|vidur|The honest adviser
4|Pandu||Father of the Pandavas
4|Madri||Mother of the twins
4|Ghatotkacha|ghatotkach,gatotkaca,ghatothkach|Bhima's half-rakshasa son
4|Subhadra||Krishna's sister, Arjuna's wife
4|Lava|luv,lav|One of Rama and Sita's twin sons
4|Kusha|kush|One of Rama and Sita's twin sons
4|Kausalya|kaushalya,kousalya|Rama's mother
4|Sumitra||Mother of Lakshmana and Shatrughna
4|Vali|bali,vaali,baali|Sugriva's brother and rival
4|Angada|angad|The vanara no one could budge
4|Jambavan|jambavant,jamvant,jambavanta|King of the bears
4|Mandodari||Ravana's wife
4|Manthara|mandhara|Whispered in Kaikeyi's ear
4|Janaka|janak|Sita's father
4|Urmila||Lakshmana's wife, left behind
4|Shabari|shabri,sabari|Tasted each berry first
4|Maricha|mareecha,marich,mareech|The golden deer
4|Shikhandi|sikhandi|The reason Bhishma lowered his bow
4|Jayadratha|jayadrath|Marked to die before sunset
4|Shantanu|santanu|Married the river Ganga
4|Satyavati||Ferrywoman who became a queen
4|Ganga||The river, and Bhishma's mother
4|Amba||Swore revenge on Bhishma
4|Sanjaya|sanjay|Described the war to a blind king
4|Shishupala|shishupal,sisupala|Allowed one hundred insults
4|Jarasandha|jarasandh|King made of two halves
4|Parashurama|parshuram,parashuram,parasurama|Appears in both epics
4|Vishwamitra|vishvamitra,viswamitra|Took the young Rama to fight demons
4|Vasishtha|vashishtha,vasistha,vashisht|The family priest of Ayodhya
4|Kripa|kripacharya|A teacher who survived the war
4|Drupada|drupad|Draupadi's father
4|Dhrishtadyumna|dhrishtadyumn,drishtadyumna|Draupadi's twin, born to kill Drona
4|Indra||King of the gods, and Arjuna's father
4|Surya|suryadev|The sun, and Karna's father
4|Shiva|shiv,mahadev|Tested Arjuna in disguise
4|Hidimbi|hidimba,hidimbaa|Bhima's wife from the forest
5|Uttara|uttaraa|Learned dance from Arjuna
5|Uttar|uttara kumara,uttar kumar,bhuminjaya|A prince braver at home than in battle
5|Virata|virat|Sheltered the Pandavas in disguise
5|Kichaka|keechaka,kichak|Killed by Bhima in the dark
5|Parikshit|parikshita,pareekshit|The heir born after the war
5|Janamejaya|janmejaya|Held the snake sacrifice
5|Iravan|aravan,iravat|Honoured at Koovagam in Tamil Nadu
5|Barbarika|barbarik,khatu shyam|Worshipped as Khatu Shyam
5|Babruvahana|babhruvahana,babruvahan|The son who defeated Arjuna
5|Chitrangada|chitrangda|A Manipur princess, in many retellings
5|Ulupi|uloopi|A Naga princess who married Arjuna
5|Vikarna|vikarn|The Kaurava who objected
5|Yuyutsu||The Kaurava who changed sides
5|Dushala|dussala,duhsala|The only sister of the hundred
5|Vrishasena|vrishasen,vrushasena|Karna's son
5|Vrishali|vrushali|Karna's wife
5|Adhiratha|adhirath|The charioteer who raised Karna
5|Radha||Karna's foster mother
5|Kritavarma|kritaverma,krtavarma|Yadava warrior on the Kaurava side
5|Satyaki|yuyudhana|Yadava warrior on the Pandava side
5|Shalya|salya,shalya king|Tricked into the wrong army
5|Bhagadatta|bhagadutta|Fought from an elephant
5|Ambika||Mother of Dhritarashtra
5|Ambalika||Mother of Pandu
5|Vichitravirya|vichitraveerya|The short-lived king of Hastinapur
5|Kacha|kach|Learned the secret of reviving the dead
5|Devayani||Loved Kacha, married Yayati
5|Sharmishtha|sharmista,sarmishtha|Princess turned maid
5|Yayati||Borrowed his son's youth
5|Shakuntala|sakuntala|Her story is told in the Mahabharata
5|Dushyanta|dushyant,dushyantha|Forgot Shakuntala
5|Nala|nal|A king ruined by dice, or the vanara who built the bridge
5|Damayanti||Picked Nala from a row of gods
5|Savitri||Argued with Death and won
5|Satyavan|satyavaan|Saved by Savitri
5|Takshaka|takshak|The serpent king
5|Maya|mayasura,maya danava,mayasur|Built the hall of illusions
5|Chitrasena|chitrasen|The gandharva who taught Arjuna music
5|Ahalya|ahilya|Turned to stone, freed by Rama
5|Gautama|gautam,gautam rishi|The sage who cursed Ahalya
5|Tataka|tadaka,thadaka,tadka|The first demon Rama fought
5|Subahu|subahu|Tataka's son
5|Khara||Shurpanakha's brother
5|Dushana|dooshana,dushan|Khara's companion in battle
5|Trijata|trijatha|Sita's kindest guard
5|Sampati|sampaati,sampathi|Jatayu's brother, who saw Lanka from afar
5|Tara||Vali's wise wife
5|Ruma||Sugriva's wife
5|Nila|neela,neel|A vanara commander in Rama's army
5|Sushena|sushen|The physician who asked for sanjeevani
5|Guha|nishad raj,nishadraj,guhan,kevat|The boatman chief
5|Sumantra||Dasharatha's charioteer
5|Akshayakumara|akshay kumar,aksha,akshaya kumar,akshay kumara|Ravana's youngest son
5|Atikaya|athikaya|Ravana's giant son
5|Prahasta||Ravana's commander
5|Malyavan|malyavana|Brother of Ravana's grandfather
5|Sulochana|pramila|Meghnad's wife, in later tellings
5|Lankini||Guard of the gates of Lanka
5|Surasa||Serpent mother who tested Hanuman
5|Simhika|sinhika|Caught Hanuman by his shadow
5|Makardhwaja|makaradhwaja,makardhwaj|Hanuman's son, in later tellings
5|Ahiravana|ahiravan,mahiravana,mahiravan|Lord of the underworld, in later tellings
5|Kubera|kuber|Ravana's half-brother
5|Rishyasringa|rishyashringa,rishyasrunga|The sage with a horn
5|Agastya|agasthya,agastyar|Gave Rama divine weapons
5|Bharadvaja|bharadwaj,bharadwaja|Hosted Rama in exile
5|Shravana Kumara|shravan kumar,shravan,shravana kumar|Carried his parents on his shoulders
5|Kabandha|kabandh|A headless demon who gave directions
5|Viradha|viradh|A demon of the Dandaka forest
3|Vishnu||Rama and Krishna are his avatars
4|Brahma||His boons cause much of the trouble
4|Yama|yamraj,yamaraja,dharma|God of death, and Yudhishthira's father
4|Vayu|pavan,pawan|The wind, father of Hanuman and Bhima
4|Agni||Fire, who testified for Sita
4|Lakshmi|laxmi|Sita is held to be her incarnation
4|Parvati|uma|Shiva's consort
4|Narada|narad,narad muni|The travelling sage
4|Garuda|garud|Freed Rama from the serpent arrows
4|Durvasa|durvasas|The sage with a temper
4|Rukmini||Krishna's queen
4|Devaki||Krishna's mother
4|Vasudeva|vasudev|Krishna's father
5|Satyabhama||Krishna's queen
5|Kamsa|kansa,kans|Krishna's uncle
5|Varuna|varun|God of the waters
5|Kaikasi|kekasi|Ravana's mother
5|Vishrava|vishravas|Ravana's father
5|Sumali||Ravana's grandfather
5|Pradyumna|pradyumn|Krishna's son
5|Samba||Krishna's son
5|Puru||Gave his father his youth
5|Vinata||Mother of Garuda
5|Kadru||Mother of the serpents
5|Rohini||Balarama's mother
5|Shanta||Rama's elder sister, in some versions
5|Ashwini Kumaras|ashwins,ashvins,ashwini kumar|Twin gods, fathers of the twins`
}
  ]
};
