/* India pack: everything the game says or accepts for this culture.
   The game logic lives in js/ and knows nothing about India.

   Answer lines:  tier | Name | other spellings, comma separated | note shown after the answer
   tier 1 = most people say it ... tier 5 = hardly anyone does.
   EVERY TIER BELOW IS A GUESS made by hand, not measured from players.
   Ordinary spelling drift (aa/a, w/v, sh/s, th/t, double letters, small typos)
   is handled by js/match.js, so list only spellings that are really different.
   Bulk lines:  tier* | Name=other name, Next name, ...   Each one is shown as written; one already listed is skipped.
   mix: answers no list could hold, such as "nutella dosa". A typed answer counts when every word
   is in one of the groups and two of them form a pair in rules: [group, group, tier].
   'base' as the tier means it counts as the plain listed answer. fillers are words to ignore.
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
  id: 'sweets', ask: 'Name an Indian sweet or dessert', drop: ['mithai', 'dessert'],
  vague: ['sweet', 'mithai', 'dessert', 'pudding', 'cake'],
  // Combined answers. A typed answer made only of these words, in an allowed pair, counts.
  // "native" always also includes every answer in the list below.
  mix: {
    groups: {
      native: 'barfi,burfi,katli,laddu,ladoo,halwa,halva,kheer,payasam,payesh,kulfi,peda,pedha,jamun,jalebi,rabri,shrikhand,pak,sandesh,chikki,modak,poli,falooda,lassi,pitha,basundi,phirni,kesari,sheera,mithai,rasgulla,rasmalai,petha,gujiya,malpua,ghevar,imarti,seviyan,paan',
      street: 'dosa,dosai,momo,momos,samosa,paratha,parantha,naan,roti,chapati,uttapam,idli,pakora,pakoda,bhajiya,vada pav,pav,bun maska,puri,poori,pani puri,golgappa,puchka,bhel,chaat,kathi roll,frankie,roll,spring roll,appam,paniyaram,vada,kachori,toast,sandwich,maggi,bonda,cheela,chilla,puff,khari,rusk,papad,papdi,kulcha,uttappam,wrap',
      world: 'cheesecake,cake,cupcake,ice cream,icecream,brownie,cookie,cookies,biscuit,donut,doughnut,tiramisu,mousse,pie,tart,trifle,pancake,pancakes,waffle,waffles,milkshake,shake,smoothie,pudding,macaron,macarons,truffle,truffles,fudge,croissant,cruffle,cronut,churro,churros,panna cotta,pannacotta,creme brulee,crumble,parfait,souffle,pavlova,baklava,kunafa,knafeh,tres leches,popsicle,gelato,sorbet,sundae,muffin,scone,eclair,profiterole,cinnamon roll,babka,mochi,boba,bubble tea,flan,custard,jelly,fondue,pop tart,lollipop,toffee,cheese cake,swiss roll,bread pudding,granola,blondie,cake pop,cake pops,semifreddo,affogato,latte,opera cake,macaroon,pastry',
      sweet: 'nutella,chocolate,choco,dark chocolate,white chocolate,oreo,biscoff,lotus,kitkat,kit kat,ferrero,ferrero rocher,snickers,dairy milk,bournvita,milo,strawberry,blueberry,raspberry,berry,berries,cherry,banana,apple,orange,pineapple,kiwi,grape,lychee,litchi,peach,pear,watermelon,papaya,avocado,passion fruit,vanilla,caramel,salted caramel,butterscotch,coffee,espresso,mocha,matcha,red velvet,peanut butter,marshmallow,smores,honey,maple syrup,maple,cinnamon,cream,whipped cream,cream cheese,condensed milk,milkmaid,custard,jam,sugar,brown sugar,sprinkles,hazelnut,walnut,pecan,almond,cashew,peanut,dates,fig,cranberry,lemon,lime,mint,bubblegum,black currant,blackcurrant,dragon fruit,pumpkin,carrot,beetroot,sweet potato,corn,oats,quinoa,nutella banana,rum,rum raisin,baileys,ube,lavender,milk,dry fruit,dry fruits,fruit,protein,vegan,keto,sugar free',
      desi: 'mango,aam,alphonso,kesar,saffron,elaichi,cardamom,pista,pistachio,badam,kaju,gulab,rose,gulkand,rooh afza,roohafza,paan,meetha paan,thandai,chai,masala chai,filter coffee,jaggery,gur,gud,nolen gur,coconut,nariyal,tender coconut,elaneer,mawa,khoya,malai,ghee,besan,motichoor,til,sesame,khus,kewra,saunf,fennel,imli,tamarind,kala khatta,jamun,guava,chikoo,chiku,sapota,sitaphal,custard apple,jackfruit,bael,amla,ragi,bajra,sattu,makhana,anjeer,khajoor,khajur,dal,moong,moong dal,chana dal,suji,sooji,rava,gajar,lauki,dudhi,parle g,basil seeds,sabja,dahi,rajgira,aamras,masala,adrak,ginger,haldi,turmeric,bhang'
    },
    fillers: 'sweet,sweets,indian,desi,homemade,mini,giant',
    rules: [['native', 'desi', 3], ['native', 'sweet', 4], ['native', 'native', 4], ['native', 'world', 4], ['native', 'street', 4],
      ['street', 'sweet', 4], ['street', 'desi', 4], ['world', 'desi', 4]]
  },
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
5|Chhena gaja||Odisha's fried chhena blocks
2*|Ice cream=kesar ice cream=desi ice cream,Rasgulla chaat,Meetha paan=sweet paan=paan=meetha pan,Lassi=sweet lassi=meethi lassi=mango lassi,Rice pudding cake
3*|Khoya=mawa=khoa,Rasmalai cake,Gulab jamun cheesecake,Mango pudding,Suji ka halwa,Badam halwa,Badam milk,Thandai,Chocolate barfi,Mawa cake,Fruit custard=custard=fruit salad with cream,Mawa barfi,Besan barfi,Til ladoo=tilgul=til gul=til ke ladoo,Coconut ladoo=nariyal ladoo=narkel naru=nariyal ke ladoo,Gond ladoo=gond ke ladoo=dink ladoo,Dry fruit ladoo=dryfruit laddu=date ladoo=khajur ladoo,Atta ladoo,Churma ladoo,Bread pudding,Rose milk,Sweet boondi,Gajar ka barfi,Matka kulfi,Milk peda,Seviyan kheer,Sabudana kheer=sago kheer=sabudana payasam,Makhana kheer=phool makhana kheer,Sweet corn halwa
4*|Moong dal barfi,Lauki halwa=dudhi halwa=doodhi halwa=dudhi no halvo=bottle gourd halwa,Beetroot halwa,Pumpkin halwa=kaddu halwa=kaddu ka halwa=kashi halwa=kasi halwa,Singhara halwa=singhare ka halwa,Aate ka halwa=atta halwa=kada prasad=karah prashad=kadah prasad,Banana halwa=pazham halwa=kela halwa,Pineapple kesari=pineapple sheera,Chana dal halwa,Anjeer barfi=anjeer roll=anjeer halwa=fig barfi,Badam barfi=badam katli=almond barfi,Pista roll=kaju pista roll=kaju roll,Kopra pak=kopra paak=coconut burfi=kobbari mithai=kobbari burfi,Dates roll=khajur roll=khajur pak,Lauki barfi,Seven cups barfi=7 cup barfi=seven cup burfi,Motichoor cheesecake,Mango shrikhand=amrakhand=aamrakhand,Kesar pista shrikhand,Rose kulfi,Paan kulfi,Gulkand,Murabba=amla murabba=aam ka murabba,Aam papad=mango papad=mamidi tandra=aam satva=amsotto=aamsotto,Panchamrit=panchamrut=panchamritam=panchamirtham,Imli candy=imli,Buddhi ke baal=candy floss=budhi ke baal=cotton candy,Gola=baraf gola=ice gola=chuski=kala khatta,Rewri=revdi=rewadi=revri,Batasha=batashe=patasha,Mishri=rock candy,Elaichi dana=chironji dana,Shakkar para,Khurma=khurmi,Parle g cake,Boondi raita dessert,Rasmalai tres leches,Khajoor,Tutti frutti cake,Nariyal barfi=thengai burfi=thengai barfi,Kheer puri,Rabri jalebi=jalebi rabri,Rabri falooda=falooda kulfi=kulfi falooda,Royal falooda,Malai ghevar=mawa ghevar,Malai sandwich=malai chop,Rajbhog=raj bhog=rajbhog sweet,Kesar peda,Milk pudding,Vattalappam=vattilappam,Kaju pak,Chocolate peda,Karupatti mittai,Kamarkat=kamarkattu,Then mittai=thaen mittai=honey candy,Elantha vadai,Poli=coconut poli=thengai poli,Suzhiyam=sugiyan=susiyam=seeyam=sukhiyan=sugiyam,Appam with coconut milk=sweet appam,Paniyaram=kuzhi paniyaram=sweet paniyaram=gunta ponganalu,Aval payasam=poha kheer=poha payasam=chuda kheer,Paruppu payasam=parippu payasam=pradhaman parippu=moong dal payasam=pasi paruppu payasam,Semiya payasam=vermicelli payasam=shavige payasa,Paal payasam=palpayasam=pal payasam,Javvarisi payasam,Gasagase payasa=khus khus kheer,Chakka pradhaman=jackfruit payasam=chakka payasam,Chakkavaratti=chakka varatti,Elaneer payasam=tender coconut payasam=tender coconut pudding
5*|Aravana=aravana payasam,Paramannam=paravannam=bellam paramannam,Kaja,Gottam kaja,Tapeswaram kaja,Bobbatlu,Bandar laddu=thokkudu laddu=tokkudu laddu,Sunnundalu=urad dal ladoo=sunni undalu,Arisa,Chalividi,Pala munjalu=palamunjalu,Bellam gavvalu,Kakara pitha,Poornam boorelu,Jaggery kaja,Kova kajjikayalu,Pala kova,Junnu=kharvas=ginnu=colostrum pudding=seem paal,Rava laddu,Maa laadu=maladu=pottukadalai urundai,Porivilangai urundai=porulvilanga urundai,Nei urundai=nei appam,Karupatti halwa,Muscoth halwa=mascoth halwa=muskoth halwa,Iruttukadai halwa,Dumroot=dumroot halwa,Belgaum kunda=kunda,Dharwad peda,Gokak karadantu=karadantu=antina unde,Chiroti=pheni=chirotti=padar peni,Hayagreeva=hayagriva=hoorana,Holige,Kayi holige,Huggi=godhi huggi,Mandige=mande=mandige sweet,Halbai=haalbai,Kashi halwa,Sajjige,Rave unde,Shenga unde,Sihi kadubu=kadubu,Athirasa,Kobbari louz=kobri mithai,Champakali,Mahim halva,Kharvas,Naralachi vadi=naral vadi,Naralachi karanji,Ukdiche modak=steamed modak,Talniche modak=fried modak,Sanjori=sanjorya=saanjori,Satorya=satori sweet,Khajoor poli,Gulachi poli=gul poli=til poli,Shengdana ladoo,Rava besan ladoo,Dinkache ladoo,Methi ladoo=methi na ladoo,Chirote,Anarase,Khavyache pan,Sudharas,Shira,Shevaya kheer,Alivache ladoo=haleem ladoo,Neureos=nevris=nevryo,Dodol,Doce de grao=doce=chana doce=dose de grao,Perad=guava cheese=goiabada,Serradura=sawdust pudding,Bolinhas=bolinha=goan coconut cookies,Batica=baath cake=bath cake=batk,Pinagr=pinag,Kulkuls=kulkul=kidyo=kalkals,Patolyo,Mangane=manganem,Alle belle=alebele,Pasteis de santa clara,Dedos de dama,Kokad,Sukhdi=gol papdi=gur papdi=gud papdi=goad papdi,Ghari=surti ghari,Halvasan=khambhat halvasan,Kansar,Magas=magaj=magas ladoo,Adadiya=adadiya pak=adadiyo,Gundar pak=gunder pak,Mesub=mesuk,Copra pak,Ghughra,Fada lapsi,Keri no ras,Topra pak,Khajur pak,Thabdi peda=thabdi,Salam pak,Saath,Monthar,Lagan nu custard,Ravo=parsi ravo,Malido=parsi malido,Dar ni pori,Bhakhra=parsi bhakra,Kopra pak parsi,Ghebar,Feeni,Mawa kachori=jodhpuri mawa kachori=mawa kachauri,Milk cake alwar=alwar ka mawa,Dil jani=diljani,Rabdi ghevar,Chandrakala=suryakala,Balushahi rajasthani,Kalakand alwar,Mishri mawa,Gulab sakri=gulab shakri,Dilkushal=dil khushal=besan chakki=mohanthal chakki,Tilpatti=til papdi=til patti,Moong thal,Panjeeri=dhaniya panjiri,Jaleba,Gur ka halwa,Doda barfi=dodha barfi=doda=dhodha,Patasa,Gur ke chawal=meethe chawal=zarda=zarda pulao=sweet rice=mithe chawal=kesari bhaat,Rau di kheer=rauh di kheer=rasawal=rasiya=ganne ki kheer,Mithi roti=meethi roti,Pua=gulgula=gulgule=gulgulla=meethe pakore,Khabeesa,Suhali,Alsi ki pinni,Khajla=khajla sweet,Tosha=toshe=tosha sweet,Khurchan=khurchan mithai,Daulat ki chaat=malaiyo=makhan malai=nimish=malai makkhan=namash=nimas,Khoya jalebi=mawa jalebi,Mawa bati=mava bati=mawa baati,Shrikhand vadi,Khopra pak,Garadu sweet,Bhutte ka halwa,Kusli,Dehrori,Arsa=arse=arsay,Bal mithai almora,Jhangora kheer=jhangore ki kheer,Mandua ladoo,Singal=singal kumaoni=shai,Babru=mitha babru,Meetha bhaat=mitta=mithdee,Patande=patanday,Sidu sweet=siddu,Shufta=shufta kashmiri,Phirni kashmiri,Modur pulav=modur pulao=kashmiri sweet rice,Roth=kashmiri roth,Basrakh=basrak,Khubani halwa,Khambir sweet,Khapse=khapsay=khabse,Sel roti=selroti,Lal mohan,Kheer sel,Belgrami=belgrami mithai,Lai=ramdana lai=ram dana laddu=rajgira ladoo=rajgira chikki,Tilkut=gaya tilkut,Anarsa bihar,Pedakiya=pedukia,Khaja silao,Khurma bihar=belgrami khurma=udwantnagar khurma,Parwal mithai,Dal pitha sweet,Chandrakala bihar,Kasar=kasar ladoo=kasaar,Makhana pag,Malpua bihar,Rasiyaw=rasiyav,Dudhauri=dudhouri,Balushahi,Dhuska sweet,Nimki sweet,Kala jamun=kalo jam=kalajam=black jamun=kaala jamun,Chanar jilipi=chhanar jilapi=chhena jalebi=chhena jilapi=paneer jalebi=chhena jhili=chenna jalebi,Chhanar payesh=chhena kheeri=paneer kheer=chenna payesh,Nolen gurer sandesh=nolen gur sandesh=gurer sandesh,Nolen gurer rosogolla=nolen gur rasgulla,Nolen gurer payesh=payesh=nolen gur payesh,Nolen gur ice cream,Kheer sandesh,Monohara=manohara,Kancha golla=kachagolla=kanchagolla,Makha sandesh,Norom pak sandesh,Komola bhog=kamala bhog=komolabhog=orange rasgulla,Kheer komola=kamala kheer=orange kheer,Danadar=danadaar,Goja=jibe goja,Khirer chop=khirer chop sweet=kheer chop,Nikuti=nikhuti,Darbesh=dorbesh,Rasakadamba=roshokodom=rosh kodom,Rasabali odisha,Malai chamcham,Babarsa,Sarbhaja,Chitrakoot=chitrakut,Lord chomchom=lady kenny,Dudh puli=doodh puli=puli pithe=dudh puli pithe=dudhpuli,Gokul pithe=gokul pitha,Bhapa pithe=bhapa pitha,Nakshi pitha,Chitoi pitha=chitol pitha=chitou pitha,Ranga aloor puli=ranga alur pantua,Mug pakon,Mugher puli=moog puli,Taler bora=taal er bora=taler bara=taal bora,Taler kheer,Kolar bora,Bhapa doi=steamed yogurt=bhapa mishti doi,Aam doi,Chaler payesh,Murir moa=muri laru=murir moya=muri naaru,Chirer moa,Tiler naru=tiler khaja=til naaru,Gurer naru,Sirir naru,Loskora=laskora,Elo jhelo,Patali gur=nolen gur=khejur gur=date palm jaggery,Bonde,Ghila pitha=gheela pitha,Tekeli pitha,Sunga pitha,Narikol laru=narikolor laru,Kol pitha,Fat pitha,Arsa odisha=arisa pitha odisha,Manda pitha=manda,Enduri pitha,Poda pitha=podo pitha,Kakara,Chakuli pitha=saru chakuli,Chuda ghasa=chura ghasa,Khaja puri,Chhena jhilli,Khira sagara=kheer sagar=khir sagar=khirasagara,Rasagola pahala=pahala rasagola,Khasta gaja,Magaja ladu,Rabidi,Attakali,Makuti,Dhup pitha,Pani pitha,Payokh=payox,Koat pitha,Changbang leh kurtai=kurtai,Madhurjan thongba=madhujan,Heingan pitha,Pukhlein=putharo sweet,Sakin gata=sakin,Awan bangwi,Kelli chana,Mandira,Rose cookies=achu murukku=achappam=rose cookie=gulabi puvvulu,Kuzhalappam,Unnakkaya=unnakaya,Pazham pori=pazhampori=banana fritters=ethakka appam=banana bajji,Pazham nirachathu=pazham nirachath,Mutta mala=muttamala=mutta surka,Kinnathappam=kinnathappam kerala=kinnathappam,Kalathappam=kaltappam,Elayappam=ela ada=ila ada=elai adai=valsan,Kumbilappam=kumbil appam=therali appam,Kozhukatta=sweet kozhukatta,Avalose unda=ariyunda=avalosunda,Churuttu,Vattayappam=vatta appam,Sharkara varatti=sharkara upperi=sarkara varatti,Chakka ada,Karikku pudding,Kozhikodan halwa=kozhikode halwa=calicut halwa=kozhikodan halva,Plum cake=kerala plum cake=allahabadi cake,Neyy pathiri sweet,Chatti pathiri sweet=chattipathiri,Pidi sweet,Thengai burfi,Ukkarai=okkarai=ukkara,Thirattipal=therattipal=theratti paal,Asoka,Akkaravadisal=akkara adisil=akkaravadisil,Kavuni arisi=kavuni arisi sweet=kavanarisi=black rice pudding,Kandarappam=kandharappam,Paal kozhukattai=pal kozhukattai=paala thalikalu=palathalikalu,Pori urundai=puffed rice balls=murmura ladoo=puffed rice ladoo,Kadalai urundai=peanut ladoo=verkadalai urundai,Ellu urundai=sesame balls,Inji morabba=inji marappa,Panagam=panakam,Jigarthanda=madurai jigarthanda,Ada payasam,Neer dosa with jaggery,Kul kul,Nungu sarbath,Rasayana=banana rasayana=seekarane=sikran=shikran,Qimam seviyan=kimami sewai=kimami sevai=qiwami seviyan=muzaffar=muzaffar seviyan,Sheermal=sheermaal=bakarkhani=baqarkhani,Shahi tukray,Badam ki jali=badam jaali,Jauzi halwa=jouzi halwa=halwa jauzi,Habshi halwa,Sohan halwa delhi,Gil e firdaus=gil e firdous=gile firdaus,Lauz=ashrafi=ashrafi lauz,Osmania biscuit,Anokhi kheer=anday ka halwa=ande ka halwa=egg halwa,Phirni zafrani,Malida=maleeda=malidah,Khajur ki chutney sweet,Meethe samose=sweet samosa=mawa samosa=mithe samose,Chocolate modak,Oats ladoo,Ragi ladoo=ragi laddu=finger millet ladoo,Ragi halwa=ragi manni,Quinoa kheer,Bajra ladoo=bajre ke ladoo=kuler=kuler ladoo,Dry fruit chikki=kaju chikki,Lonavala chikki,Rajgira,Sharifa kheer=sitaphal rabri=custard apple rabri=sitaphal basundi,Angoori rabri=angoor rabri=angoori rasmalai=angoori basundi,Lychee kheer=litchi kheer=lichur payesh,Apple kheer=seb ki kheer,Carrot kheer=gajar kheer=gajar ki kheer,Lauki kheer=dudhi kheer=doodhi kheer,Beetroot kheer,Badam kheer=badam payasam=almond kheer,Chocolate kheer,Mango kheer=mango payasam=mango rabri,Matar barfi=matar ki barfi,Mirchi halwa=mirch ka halwa=hari mirch halwa=chilli halwa,Pyaz ka halwa=onion halwa=pyaz kheer=benami kheer=lahsun ki kheer=garlic kheer,Papaya halwa=papita halwa,Ash gourd halwa=kashi halwa,Aloo halwa=aloo ka halwa=potato halwa=shakarkandi halwa=sweet potato halwa,Jamun sorbet,Bebinca ice cream,Shakarkandi rabri=shakarkandi kheer=sweet potato kheer,Petha paan=angoori petha=kesar petha,Raskadam,Milk toffee=milk powder barfi=milkmaid barfi=milkmaid fudge,Chocolate chikki,Kulfi stick,Coffee barfi=coffee halwa`
},
{
  id: 'festivals', ask: 'Name a festival celebrated in India', drop: ['festival', 'puja', 'pooja', 'jayanti', 'day', 'mela'],
  reject: ['monday', 'sunday', 'tuesday', 'birthday', 'mardi gras'],
  vague: ['new year', 'harvest', 'harvest festival', 'puja', 'jayanti'],
  mix: {
    groups: {
      place: 'delhi,mumbai,bombay,kolkata,calcutta,chennai,madras,bengaluru,bangalore,hyderabad,pune,ahmedabad,surat,jaipur,udaipur,jodhpur,jaisalmer,bikaner,pushkar,ajmer,lucknow,varanasi,banaras,kashi,agra,mathura,vrindavan,barsana,ayodhya,prayagraj,allahabad,haridwar,rishikesh,ujjain,indore,bhopal,gwalior,khajuraho,nashik,nagpur,goa,kochi,cochin,thrissur,trivandrum,kozhikode,madurai,mysuru,mysore,hampi,mangalore,coorg,ooty,tirupati,vizag,vijayawada,puri,bhubaneswar,cuttack,konark,patna,gaya,ranchi,raipur,bastar,guwahati,shillong,imphal,kohima,aizawl,agartala,itanagar,gangtok,darjeeling,srinagar,jammu,leh,shimla,manali,kullu,dharamshala,amritsar,chandigarh,ludhiana,patiala,dehradun,nainital,almora,rajasthan,gujarat,gujarati,punjab,punjabi,haryana,himachal,uttarakhand,kashmir,kashmiri,ladakh,maharashtra,maharashtrian,marathi,karnataka,kannada,kerala,malayali,tamil,tamil nadu,telugu,andhra,telangana,odisha,odia,bengal,bengali,bihar,bihari,jharkhand,chhattisgarh,assam,assamese,nagaland,naga,manipur,manipuri,mizoram,mizo,tripura,meghalaya,khasi,garo,arunachal,sikkim,sikkimese,braj,kutch,konkan,parsi,sindhi,jain,sikh,tibetan,north indian,south indian,indian,desi,nri,diaspora,london,new jersey,leicester,toronto',
      kind: 'food,street food,music,folk music,classical music,dance,folk dance,classical dance,film,literature,lit,literary,book,art,arts,craft,crafts,handicraft,handloom,flower,flowers,mango,tea,coffee,wine,chilli,orange,strawberry,kite,camel,elephant,cattle,boat,snake boat,temple,chariot,beach,tribal,heritage,cultural,culture,winter,summer,monsoon,spring,theatre,jazz,sufi,ghazal,comedy,tourism,balloon,hot air balloon,bird,tiger,river,lake,sweets,biryani,seafood,rice,tulip,cherry blossom,yoga,poetry,marathon,harvest'
    },
    rules: [['native', 'place', 'base'], ['place', 'kind', 3]]
  },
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
5|Ratha Saptami|rathasapthami|For the sun
3*|New Year's Day=new years=new year's=new years eve=new year eve,Annaprashan=annaprasanam,Valentine's Day,Gandhi's birthday,Mothers' Day=mothers day,Ganga Dussehra=ganga dashami,Choti Diwali=naraka chaturdashi=narak chaturdashi=naraka chaturdasi=roop chaudas,Holika Dahan=holika=chhoti holi=choti holi=kamadahanam,Dev Uthani Ekadashi=dev uthani gyaras=devutthana ekadashi=prabodhini ekadashi,Mahalaya=mahalaya amavasya,Yoga Day=international yoga day=world yoga day,Kargil Vijay Diwas=vijay diwas,Constitution Day=samvidhan divas,Army Day,Navy Day,Air Force Day,National Youth Day=vivekananda jayanti,Engineers' Day=engineers day,Hindi Diwas,Martyrs' Day=martyrs day=shaheed diwas,Netaji Jayanti=parakram diwas=subhas chandra bose jayanti,Labour Day=may day=labor day,Women's Day=womens day
4*|Jaipur Literature Festival=jlf=jaipur lit fest,Sunburn=sunburn festival,Rann Utsav=rann festival=kutch festival=white desert festival,Desert Festival=jaisalmer desert festival,International Kite Festival=ahmedabad kite festival,Surajkund Mela=surajkund,Nehru Trophy Boat Race=snake boat race=vallam kali=boat race=aranmula boat race=vallamkali,Vaikasi Visakam=vaikasi visakham,Panguni Uthiram,Aadi Perukku=aadi perukku=padinettam perukku=adi perukku,Skanda Shashti=kanda sashti=soorasamharam=skanda sashti,Varalakshmi Vratam=varalakshmi puja=varamahalakshmi=varalakshmi vrat,Nag Diwali,Ganga Aarti=dev dipawali,Kali Chaudas,Labh Pancham=labh panchami,Vat Savitri=vat purnima=vat savitri vrat,Mangala Gauri=mangala gaur,Santoshi Mata Vrat,Satyanarayan Puja=satyanarayana puja,Govatsa Dwadashi=vasu baras=gowri habba=gauri habba=gowri ganesha,Karka Sankranti,Guru Gobind Singh Jayanti=guru gobind singh gurpurab,Guru Ravidas Jayanti=ravidas jayanti,Valmiki Jayanti=pargat diwas,Kabir Jayanti=kabir das jayanti,Shivaji Jayanti=shiv jayanti,Maharana Pratap Jayanti,Basava Jayanti,Buddha's enlightenment day=bodhi day,Dhammachakra Pravartan Day=dhamma chakra pravartan din,Mahamastakabhisheka=mahamastakabhishek=gomateshwara festival,Diwali Jain=mahavira nirvana,Navpad Oli=ayambil oli,Eid e Ghadir=eid ghadeer,Laylat al Qadr=shab e qadr=shab e meraj=lailatul qadr,Jumat ul Vida=jamat ul vida=alvida jumma,Chehlum=arbaeen=arbain,Urs=ajmer urs=urs of moinuddin chishti=ajmer sharif urs,Hazrat Ali Jayanti=hazrat ali birthday,Palm Sunday,Maundy Thursday=holy thursday,Ash Wednesday=lent,All Souls' Day=all souls day=all saints day,Feast of St Francis Xavier=st francis xavier feast=goa feast,Feast of Our Lady of Bandra=bandra fair=bandra feast=mount mary fair,Velankanni Festival=velankanni feast=our lady of velankanni,Hanukkah=chanukah=hanukah,Passover=pesach,Purim,Rosh Hashanah,Boxing Day
5*|NH7 Weekender=nh7=bacardi nh7 weekender,Magnetic Fields=magnetic fields festival,Lollapalooza India=lollapalooza,Sunsplash=goa sunsplash,VH1 Supersonic=supersonic,Echoes of Earth,Mahindra Blues=mahindra blues festival,Mood Indigo=mood i,International Film Festival of India=iffi=goa film festival,Mumbai Film Festival=mami,Kolkata Film Festival,Kolkata Book Fair=boi mela=book fair,Kala Ghoda Arts Festival=kala ghoda,Serendipity Arts Festival=serendipity,Kochi Biennale=kochi muziris biennale,Konark Dance Festival=konark festival,Khajuraho Dance Festival=khajuraho festival,Mamallapuram Dance Festival=mahabalipuram dance festival,Chennai Music Season=margazhi=margazhi festival=december season=madras music season,Thyagaraja Aradhana=tyagaraja aradhana,Tansen Samaroh=tansen music festival=tansen sangeet samaroh,Sawai Gandharva Bhimsen Mahotsav=sawai gandharva,Dover Lane Music Conference=dover lane,Harballabh Sangeet Sammelan=harballabh,Saptak=saptak festival,Hampi Utsav=hampi festival=vijaya utsav,Pattadakal Dance Festival=pattadakal,Ellora Ajanta Festival=ellora festival,Elephanta Festival,Modhera Dance Festival=uttarardha mahotsav=modhera festival,Taj Mahotsav=taj festival,Lucknow Mahotsav=lucknow festival,Ganga Mahotsav=ganga festival,Bodh Mahotsav=buddha mahotsav,Rajgir Mahotsav,Sonepur Mela=sonpur mela=sonepur cattle fair,Shravani Mela=kanwar yatra=kavad yatra=kanwariya mela,Magh Mela,Simhastha=ujjain kumbh,Nauchandi Mela=nauchandi,Gangasagar Mela=ganga sagar mela=gangasagar,Poush Mela=pous mela=shantiniketan mela,Kenduli Mela=joydev kenduli,Baneshwar Fair=baneshwar mela,Nagaur Fair=nagaur cattle fair,Tejaji Fair=veer tejaji,Ramdevra Fair=ramdev jayanti,Gogaji Fair=goga navami=gogamedi=gugga naumi,Kaila Devi Fair,Karni Mata Fair,Khatu Shyam Mela=khatu shyam falgun mela,Marwar Festival=mand festival,Mewar Festival,Bundi Utsav=bundi festival,Bikaner Camel Festival=camel festival=bikaner festival,Teej Mata,Elephant Festival=jaipur elephant festival,Mount Abu Summer Festival=summer festival,Tarnetar Fair=tarnetar mela=tarnetar,Bhavnath Mela,Madhavpur Mela=madhavpur ghed,Vautha Mela,Shamlaji Mela,Dangs Darbar=dang darbar,Kavant Mela=kavant,Ambaji Mela=bhadarvi poonam,Jhulelal,Chaliho Sahib=chaliha sahib,Thadri=thadri sindhi,Pandharpur Wari=ashadhi ekadashi=ashadi ekadashi=wari=pandharpur yatra=aashadi ekadashi,Kartiki Ekadashi,Jejuri=khandoba yatra=champa shashthi=champashashti,Narali Purnima=nariyal poornima=coconut day=narali poornima,Kanda Navami,Rangpanchami=rang panchami,Hartalika,Banganga Festival,Bhagoria=bhagoria haat=bhagoriya,Madai Festival=madai mela=mandai,Bastar Dussehra=bastar dasara,Hareli=haryali amavasya=hareli tihar=hariyali amavasya,Cherchera=chherchhera,Goncha=goncha festival,Kajli Navami=bhojali=kajlaiya,Pola Pithora=pithori amavasya,Sohrai=bandna=bandna parab,Mage Parab=mage porob=maghe parab,Baha Parab=ba parab=baha bonga,Hal Punhya=hal punya,Rohini festival=rohin,Bhagta Parab=charak puja=charak=gajan=gajan festival=chadak=nil puja=neel puja,Jawa,Karam parab,Jani Shikar,Madhushravani=madhusravani,Sama Chakeva=sama chakwa=sama chakeba,Jur Sital=jud sheetal=jude sheetal,Chaurchan=chauth chand,Kojagra,Satuan=satuani=satua sankranti,Bihula=bihula bishari,Jagaddhatri Puja=jagadhatri puja=jagaddhatri,Kartik Puja,Annapurna Puja,Itu Puja,Jamai Shashthi=jamai sasthi=jamai shasti,Rabindra Jayanti=pochishe boishakh=rabindra jayanti tagore,Nabanna=nobanno,Poush Parbon=poush sankranti=pithe parbon,Shitala Puja=sheetala ashtami=basoda=sheetla saptami=shitala satam,Rathbari,Bon Bibi,Gamha Purnima=gahma purnima,Manabasa Gurubar=manabasa,Dhanu Jatra=dhanu yatra,Sital Sasthi=sitalsasthi=sital sashthi,Kumar Purnima=kumar purnima,Pana Sankranti=maha vishuba sankranti=odia new year=mesha sankranti,Chandan Yatra=chandan jatra,Khudurukuni=khudurukuni osha,Savitri Brata=sabitri brata,Bali Jatra=boita bandana=bali yatra,Prathamastami=prathamashtami=parhuan ashtami,Taratarini Mela=tara tarini,Danda Nata,Chaitra Parba=chait parab,Joranda Mela,Me Dam Me Phi=me dam me fi,Ali Aye Ligang=ali ai ligang=aliaye ligang,Baikho=baikho festival,Bwisagu=bwisagu bodo,Rongker=rongker karbi,Kherai Puja=kherai,Bushu Dima=busu dima=bushu,Jonbeel Mela=jonbil mela,Dehing Patkai Festival=dihing patkai,Majuli Festival=raas mahotsav majuli=raas mahotsav,Tea Festival=assam tea festival,Elephant festival kaziranga=kaziranga elephant festival,Dwijing Festival=dwijing,Poi Sangken=sangken=pi mai,Garia Puja=goria puja=garia,Kharchi Puja=kharchi,Ker Puja=ker,Hojagiri,Buisu,Biju=bizu=biju chakma,Pous Sankranti Mela=tirthamukh mela,Sajibu Cheiraoba=cheiraoba=sajibu nongma panba=cheiraoba manipuri,Ningol Chakouba=ningol chakkouba=ningol chakkaba,Heikru Hidongba,Kut=chavang kut=kut festival,Gaan Ngai=gang ngai=gaan-ngai,Lui Ngai Ni=lui ngai ni=luingaini,Imoinu=emoinu,Mera Hou Chongba=mera houchongba,Sangai Festival=sangai=manipur sangai festival,Shirui Lily Festival=shirui lily=shirui,Mim Kut,Pawl Kut=pawlkut,Anthurium Festival,Tokhu Emong=tokhu emong lotha,Tuluni=tuluni sumi,Aoling=aoleang=aoleang monyu=aoling konyak,Ngada,Yemshe,Metumniu=metumneo,Naknyulem=naknyulum,Hega,Tsukhenyie=tsukheniye,Miu,Bushu jiba,Monyu,Tsungremong=tsungremmung,Amongmong=amongmong sangtam,Ahuna,Shad Suk Mynsiem,Seng Kut Snem=seng kut snem khasi,Cherry Blossom Festival=shillong cherry blossom festival=cherry blossom,Ahaia Winter Festival,Mopin=mopin galo,Solung=solung adi,Nyokum=nyokum yullo,Si Donyi=si-donyi,Boori Boot=boori boot yullo,Reh=reh idu mishmi,Tamladu=tamla du,Oriah=ojiale=oriya wancho,Chalo Loku=chalo-loku,Mol=mol tangsa,Khan=khan miji,Sarok,Nyethriyang,Pangsau Pass Winter Festival=pangsau pass,Tawang Festival,Ziro Butterfly Meet,Myoko=murung apatani,Pang Lhabsol=panglhabsol,Bumchu=bhumchu,Drukpa Tsheshi=drukpa tseshi,Lhabab Duchen=lhabab dhuechen=lha bab duchen,Tendong Lho Rum Faat=tendong lhorumfaat,Namsoong,Tihar=bhailo,Sakela=sakewa=sakela udhauli,Tamu Lhosar=sonam lhochhar=lhochhar=tamu losar=sonam losar=lochar,Barahimizong,Maghe Sankranti,Janai Purnima,Phulpati=fulpati=phulpati darjeeling,Red Panda Festival=red panda winter carnival,International Flower Festival,Ladakh Festival=ladakh festival leh,Sindhu Darshan=sindhu darshan festival,Phyang Tsedup=phyang=phiyang,Thiksey Gustor=gustor=thikse gustor=spituk gustor,Yuru Kabgyat=lamayuru festival,Dosmoche=dosmochey,Matho Nagrang=matho,Stok Guru Tsechu=tsechu,Navreh=nauroz kashmiri=kashmiri new year,Herath=herath kashmiri=hayrath,Khir Bhawani Mela=kheer bhawani=mela kheer bhawani,Pandit Zyeth Atham=zyeth atham,Tulip Festival=srinagar tulip festival,Shikara Festival=dal lake festival,Amarnath Yatra=amarnath,Bahu Mela,Jhiri Mela,Patnitop Festival,Kullu Dussehra=kullu dasara,Minjar Mela=minjar=minjar fair,Lavi Fair=lavi mela=rampur lavi,Renuka Fair=renuka mela,Mandi Shivratri=shivratri fair mandi=mandi shivratri fair,Phulaich=fulaich=ookhyang,Halda=halda festival=halda lahaul,Sazo,Chet festival=doongri mela=hadimba mela=dhungri mela,Phagli=fagli,Winter Carnival=manali winter carnival=shimla summer festival,Sair=sairi sankranti=saja,Nanda Devi Raj Jat=nanda devi mela=nanda devi raj jaat=nandashtami,Uttarayani Mela=uttarayani=ghughutiya=ghughuti=kale kauva,Bikhauti=bikhoti mela=syalde bikhauti,Butter Festival=anduri utsav=butter holi,Egas=igas bagwal=igas=budhi diwali=burhi diwali,Olgia=ghee sankranti=ghee sankrant=ghee tyohar,Hilljatra=hill jatra,Kandali=kandali festival=kangdali,Purnagiri Mela,Bissu Mela=bissu,Phool Sankranti,Gadhimai,Jauljibi Mela=jauljibi,Hola,Maghi Mela=muktsar mela,Jor Mela=shaheedi jor mela=fatehgarh sahib jor mela,Chhapar Mela=chappar mela=chhapar da mela,Roshni Mela=jagraon roshni mela,Bandi Chhor,Kila Raipur=kila raipur sports festival=rural olympics,Patiala Heritage Festival,Basant Punjabi=kite basant,Teeyan=teeyan da mela=tiyan,Sanjhi=sanjhi mata=saanjhi,Pinjore Heritage Festival=mango mela=mango festival=international mango festival,Phulera Dooj=phulera duj,Barsana Holi=lathmar,Braj Holi=brij holi=phoolon ki holi=phoolon wali holi,Radhashtami barsana,Bada Mangal=budhwa mangal,Deva Sharif Mela=deva mela,Kampil Mela,Ram Barat,Bateshwar Fair=bateshwar mela,Kailash Fair,Nag Nathaiya=naag nathaiya,Bharat Milap=nati imli bharat milap,Dhrupad Mela,Sankat Mochan Sangeet Samaroh=sankat mochan music festival,Rangbhari Ekadashi=rangbhari=masan holi=masaan holi,Lohri Tiloi,Karaga=bengaluru karaga=bangalore karaga,Kadalekai Parishe=groundnut fair=kadlekai parishe,Vairamudi=vairamudi utsava,Karnataka Rajyotsava=kannada rajyotsava,Gowri Habba,Puttari=huthri=huttari=puthari=puthari coorg,Kailpodh=kail podh=kailpoldu,Kaveri Sankramana=cauvery sankramana,Tula Sankramana,Bisu Parba=bisu=bisu tuluva,Aati Hunnime=aatida onji dina=aati,Bhuta Kola=bhoota kola=nema=daiva nema,Tulu parba,Kadamba Utsav=kadamba utsava,Lakkundi Utsav,Ellu Amavasya=yellu amavasya,Kara Hunnime=kara hunnime bulls,Banashankari Jatre=banashankari,Sammakka Saralamma Jatara=medaram jatara=sammakka sarakka=medaram,Yedupayala Jatara,Deccan Festival=deccan mahotsav,Peerla Panduga=peerla,Eruvaka Purnima=eruvaka,Tirupati Brahmotsavam=brahmotsavam=tirumala brahmotsavam=brahmotsavams=srivari brahmotsavam,Ratha Sapthami tirumala,Vaikuntha dwadashi,Kotappakonda,Rottela Panduga=rottela panduga=rotiyan ki eid=rottela pandaga,Visakha Utsav=vizag utsav,Lumbini Festival,Atla Tadde=atla taddi=atlatadde,Polala Amavasya,Undralla Tadde,Pushkaram=godavari pushkaralu=krishna pushkaram=pushkaralu=pushkaram,Kanuma=mukkanuma,Samme mela,Chithirai Thiruvizha=chithirai festival=meenakshi thirukalyanam=chithirai thiruvizha=meenakshi tirukalyanam,Natyanjali=natyanjali festival,Arudra Darisanam=arudra darshan=thiruvathirai,Masi Magam=maasi magam,Koovagam=koothandavar=aravan festival=koovagam festival,Mahamaham=mahamaham kumbakonam,Aadi Pooram=andal jayanti=aadi pooram,Karaikal Mangani,Thai Amavasai,Float Festival=theppam=teppam=theppotsavam,Kanuri=kanduri=nagore kanduri=nagore urs,Avani Avittam=upakarma=avani avittam,Villupattu,Kodai Vizha=yercaud summer festival=ooty flower show=flower show=ooty summer festival,Bogi=bhogi pongal,Kaanum Pongal=kanum pongal,Golu=bommai golu=kolu=bommala koluvu=navaratri golu,Attuvela=arattupuzha pooram,Aarattu=arattu,Chettikulangara Bharani=chettikulangara=kumbha bharani,Kodungallur Bharani=kodungalloor bharani=kodungallur,Makaravilakku=makara vilakku=mandala pooja=sabarimala=mandalam makaravilakku,Guruvayur Ekadasi=guruvayur utsavam,Chembai Sangeetholsavam=chembai,Thiruvathira=dhanu thiruvathira,Nenmara Vallangi Vela=nenmara vela=vela,Uthralikavu Pooram=uthralikkavu,Kalpathy Ratholsavam=kalpathy ratholsavam,Vaikathashtami=vaikom ashtami,Ettumanoor Ezharaponnana=ezhara ponnana,Malanada Kettukazcha=kettukazhcha=kettukazcha=malanada,Edappally Perunnal=puthuppally perunnal=perunnal,Manarcad Perunnal=manarcad feast=ettu nombu,Beemapally Uroos=beemapalli uroos,Malayattoor Perunnal=malayattoor,Arthunkal Perunnal=arthunkal,Cochin Carnival=pappanji=kochi carnival,Kerala School Kalolsavam=school kalolsavam=kalolsavam,Kerala Piravi=kerala day,Nishagandhi Festival,Swathi Sangeethotsavam,Pulikali=puli kali,Athachamayam=atham,Karkidaka Vavu=karkidaka vavu bali=vavu bali,Nadukani,Shigmo parade,Bonderam=bonderam divar,Narkasur Vadh=narkasur parade=narakasura vadh,Three Kings Feast=reis magos=festa dos reis,Zatra=zatra goa=shantadurga jatra=shirgao zatra,Sangodd=saint peter feast,Chikal Kalo=chikhal kalo=mud festival,Touxeachem Fest=cucumber feast,Novidade,Ladainha,Grape Escapade,Goa Liberation Day=liberation day,Maharashtra Day=maharashtra din=gujarat day,Punjab Day,Odisha Day=utkal divas=utkal dibasa,Bihar Diwas,Rajasthan Diwas,Statehood Day,Subho Bijoya=sindur khela=sindoor khela,Muharram taziya,Jashn e Rekhta=rekhta,Island Tourism Festival=andaman tourism festival,Subhash Mela,Ossuary feast=panuohonot,Pondicherry Heritage Festival=bastille day=french festival,Masi Magam pondicherry,Tarpa festival=tarpa,Diu Festival=festa de diu,Durga Ashtami=ashtami=mahashtami=maha ashtami=kanya pujan=kanjak,Maha Navami=mahanavami=navami,Sharad Purnima vrat,Ekadashi=nirjala ekadashi=nirjala ekadasi=bhimseni ekadashi,Amavasya=somvati amavasya=mauni amavasya,Purnima=paush purnima=magh purnima=maghi purnima,Pradosh=pradosh vrat=pradosham,Sankashti Chaturthi=sankashti=angarki chaturthi=sakat chauth=til chauth,Ananta Chaturdashi=anant chaturdashi=anant chaturdasi=ganesh visarjan=visarjan,Rishi Panchami=rishi panchami vrat,Kalashtami=kaal bhairav jayanti=bhairav ashtami,Dattatreya Jayanti=datta jayanti,Narasimha Jayanti=narsimha jayanti,Parshuram Jayanti=parashurama jayanti,Sita Navami=janaki navami=vivah panchami=vivaha panchami,Gita Jayanti=geeta jayanti=gita mahotsav,Shani Jayanti=shani amavasya,Surya Shashti=lolark shashti,Chaitra Navratri=vasant navratri=gupt navratri,Lakshmi Panchami,Hal Shashti=halchhath=lalahi chhath=balaram jayanti,Mahesh Navami,Vishwakarma day,Shankaracharya Jayanti,Ramanuja Jayanti,Madhva Navami,Thiruvalluvar Day=thiruvalluvar,Sri Aurobindo Jayanti,Ramakrishna Jayanti=kalpataru day,Guru Arjan Dev martyrdom day=shaheedi purab=chhabeel=guru arjan dev gurpurab,Guru Tegh Bahadur martyrdom day=guru tegh bahadur shaheedi diwas,Zarathosht Diso=zartosht no diso=farvardigan=muktad,Jamshedi Navroz=jamshedi navroze,Gahambar=gahanbar=ghambar,Tu BiShvat=malida bene israel=simchat torah=sukkot,Lunar New Year=chinese new year,Bahai New Year=ridvan=naw ruz,Khamti sangken,Tree festival=van mahotsav,Tulsi Pujan Diwas,Rashtriya Ekta Diwas=national unity day,National Space Day,National Sports Day,Children's film festival,Doctors' Day=doctors day,Friendship Day,Father's Day=fathers day,Halloween,Rose Festival=chandigarh rose festival=rose day,Garden Festival=garden tourism festival,Delhi Food Truck Festival=national street food festival=street food festival,Qutub Festival=qutub mahotsav,Bharat Rang Mahotsav=nsd theatre festival=theatre festival,Delhi International Arts Festival=ananya dance festival,Bharat Parv,Bengaluru Habba=bengaluru utsava,IPL=indian premier league`
},
{
  id: 'srk', ask: 'Name a film Shah Rukh Khan appears in', drop: ['film', 'movie'],
  vague: ['kabhi', 'dil'],
  prefix: true,   // the first words of a long title are enough, when only one title fits
  mix: { groups: {}, rules: [], fillers: 'srk,shahrukh,shah,rukh,khan,starring,with,2006,2012,1995,2015,hindi,bollywood' },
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
5|The Zoya Factor|zoya factor|2019, voice only
4*|The Incredibles=hum hain lajawab=incredibles hindi,The Lion King=lion king=lion king hindi=mufasa=mufasa the lion king
5*|In Which Annie Gives It Those Ones=annie,Idiot=ahamaq=idiot 1992,Mahaan Karz=maha karz,The Inner World of Shah Rukh Khan=the inner and outer world of shah rukh khan=inner outer world of shah rukh khan,The Romantics`
},
{
  id: 'languages', ask: 'Name a language spoken in India, apart from English', drop: ['language', 'bhasha'],
  vague: ['dravidian', 'adivasi', 'tribal', 'naga'],
  reject: 'mandarin,cantonese,chinese,thai,roman,greek,latin,korean,japanese,burmese,german,spanish,italian,russian,turkish,dutch,polish,danish,swedish,norwegian,finnish,hungarian,romanian,bulgarian,serbian,croatian,czech,slovak,ukrainian,hebrew,yiddish,swahili,zulu,hausa,yoruba,igbo,amharic,somali,malay,indonesian,javanese,tagalog,filipino,vietnamese,khmer,lao,mongolian,uzbek,kazakh,armenian,georgian,albanian,basque,catalan,irish,welsh,gaelic,icelandic,maori,hawaiian,samoan,aramaic,kurdish,azerbaijani,java,indian'.split(','),
  mix: {
    groups: {
      place: 'delhi,mumbai,bombay,kolkata,chennai,madras,bangalore,bengaluru,mysore,mysuru,hyderabad,hyderabadi,pune,puneri,lucknow,lucknowi,lakhnavi,banarasi,bihari,bengali,punjabi,rajasthani,gujarati,maharashtrian,kerala,malabar,malabari,travancore,kochi,thrissur,kongu,coimbatore,madurai,tirunelveli,nellai,jaffna,coastal,konkan,goan,mangalorean,mangalore,dharwad,north karnataka,rayalaseema,telangana,andhra,coastal andhra,godavari,kolhapuri,nagpuri,malwa,majha,doaba,pakistani,kashmiri,ladakhi,jammu,himachali,fiji,mauritian,trinidad,guyanese,south african,singapore,malaysian,western,eastern,northern,southern,north,south,old,ancient,classical,medieval,modern,standard,colloquial,rural,village,street,tribal,brahmin,dalit,muslim,christian,jewish,parsi,urban,british'
    },
    rules: [['native', 'place', 4]]
  },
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
5|Tibetan||Spoken in Ladakh, Dharamshala and other settlements
3*|Sign language=indian sign language=isl=indo pakistani sign language
4*|Tanglish=tamglish=tamil english,Tenglish=telgish=telugu english,Kanglish=kannada english,Manglish=malayalam english,Benglish=banglish=bonglish=bengali english,Punglish=pinglish=punjabi english,Gujlish=gujarati english,Marathlish=minglish=marathi english,Urdish=urdu english,Indian English=desi english=butler english,Khari Boli=khariboli=khadi boli=kauravi,Bambaiya=bambaiya hindi=mumbaiya=bombay hindi=tapori,Romani=romany,Fiji Hindi=caribbean hindustani=sarnami,Persian=farsi,Arabic,Portuguese=goan portuguese=indo portuguese,French=pondicherry french,Vedic Sanskrit=vedic
5*|Harauti=hadoti=hadauti,Dhundhari=dhundari=jaipuri,Mewati,Shekhawati,Wagdi=vagdi=wagri,Bagri,Godwari,Nimadi=nimari,Banjari=lambadi=gor boli=lambani=gorboli=lamani,Bhili dialects=bhilali,Barel=bareli=pauri,Gamit=gamti,Vasavi,Dhodia=dhodiya,Dhanki=dangi,Kokna=kukna,Varli=warli,Katkari=kathodi,Vadvali,Samavedi,Malvani=malwani,Chitpavani=chitpavani konkani,Koli,Agri=aagri,Kudali,Saurashtri,Kathiawadi=kathiyawadi,Surti,Charotari,Parsi Gujarati,Memoni=memon,Lisan ud Dawat=lisan al dawat=lisaan ud dawat,Khojki,Jadgali,Siraiki=saraiki=seraiki=multani,Pothohari=pahari pothwari=pothwari=potohari,Hindko,Majhi=majhi punjabi,Doabi,Malwai,Puadhi=powadhi,Gojri=gujari=gujri=gojari,Bhadarwahi=bhaderwahi=bhadrawahi,Pogali=poguli,Kishtwari=kashtwari,Shina=sheena,Burushaski,Balti,Purgi=purik=purki,Zanskari=zangskari,Changthang=changthangi,Brokskat=brokpa=dah hanu,Lahauli=lahuli=lahuli spiti,Pattani lahaul=pattani=manchad,Spiti=spiti bhoti,Kullui=kulvi=kullvi,Mandyali=mandiyali,Chambeali=chambyali=chamiyali,Kangri dialect,Kahluri=bilaspuri,Sirmauri=sirmouri,Mahasui=mahasu pahari,Hinduri=handuri,Gaddi=gadi=bharmauri,Churahi,Pangwali=pangi,Jaunsari=jaunsari bawari,Jad=jadh,Rongpo=marchha,Byangsi=byansi,Chaudangsi,Darmiya=darma,Raji=rawat raji,Buksa=bhoksa,Tharu=tharuhat,Kannauji=kanauji=kannauji hindi,Bhojpuri caribbean,Bajjika=vajjika,Surjapuri=surajpuri,Khortha=khotta,Panchpargania=panch pargania=tamaria,Thethi=thethi maithili,Sadani,Nagpuria,Asuri=asur,Birhor,Birjia=brijia,Korwa=kodaku,Turi,Bhumij,Mahali=mahli,Koda=kora,Juang,Bonda=bondo=remo,Gadaba=gutob=gadba,Gorum=parengi=parenga,Gta=didayi=didei,Pengo,Manda=manda khond,Konda=konda dora=kubi,Naiki=naikri,Parji=duruwa=dhurwa,Ollari=ollari gadaba,Maria=madia=maria gondi=muria,Dorli=dorla,Bhatri=bhatri odia,Desia=desiya=koraputi,Adivasi Oriya=kotia=adivasi odia,Bhulia=bhulia odia,Baleswari,Ganjami,Reli=relli,Surgujia=sargujia,Baiga=baigani=bhumia,Lodhi=lodhi language,Agariya=agaria,Nihali=nahali,Powari=pawari=povari,Lodhanti,Kalto,Andh=andhi,Dakhini urdu,Yerukala=erukala=korava=kurru,Waddar=vaddar,Chenchu=chenchu telugu,Savara dialect,Kui dialect,Holiya=holia,Badaga dialect,Kota,Kurumba=kurumba kannada=jenu kurumba=betta kurumba=alu kurumba,Paniya,Kurichiya=kurichia,Ravula=yerava=adiyan,Kadar=kadar kerala,Malasar,Mudugar=muduga,Muthuvan=mudhuvan,Mannan,Urali,Paliyan=paliya,Pallan,Malapandaram,Malayaraya=malai arayan=mala arayan,Kanikkaran=kani,Eravallan=eravallan language,Sholaga=soliga=sholiga,Kudiya,Koraga,Bellari=belari,Are Bhashe=arebhashe=arebhase=gowda kannada,Havyaka=havigannada=havyaka kannada,Kundagannada=kundapra kannada=kundapura kannada,Sankethi=sankethi tamil,Hebbar Iyengar=hebbar tamil,Iyengar Tamil=brahmin tamil,Arabi Malayalam=mappila malayalam=arabi malayalam,Arwi=arabu tamil=arabic tamil,Suriyani Malayalam=karshoni=garshuni,Judeo Malayalam=jewish malayalam,Judeo Marathi=bene israel marathi,Jeseri=jesri=dweep bhasha=lakshadweep malayalam,Mahl=dhivehi=divehi=maldivian=mahal,Nawayathi=navayathi=nawayati=bhatkali,Marathi thanjavur=thanjavur marathi,Navayat konkani,Kristi=korlai creole=korlai portuguese=kristi portuguese=nou ling,Cochin Portuguese creole=vypin creole=cochin indo portuguese,Diu creole=diu indo portuguese=daman creole=daman portuguese,Andaman Creole Hindi=andamanese hindi,Shompen=shom pen,Sentinelese language,Jangil,Aka Jeru=jeru=aka-jeru,Aka Bo=bo,Aka Kora,Aka Bea,Nancowry=nankwari,Chowra=chaura,Teressa,Bodo dialects=mech=mechi,Dimasa Kachari=kachari,Tiwa=lalung,Deori,Hajong,Koch=koch rabha,Garo dialects=achik=a chik=mandi,Atong=a tong,Ruga,Pnar=jaintia=synteng=pnar jaintia,War=war jaintia=war khasi,Lyngngam=lyngam,Biate=biete,Hrangkhol=hrangkhawl,Hmar,Paite=paite chin,Vaiphei=vaiphei language,Simte,Gangte,Zou=zo=zomi,Kom=kom rem,Aimol,Anal,Chothe,Chiru,Lamkang,Maring=maring naga,Moyon,Monsang,Tarao,Purum=kharam,Koireng=koirao=koren,Liangmai=liangmei,Maram=maram naga,Mao=mao naga=sopvoma,Poumai=poumei=poula,Rongmei=kabui=rongmei naga,Zeme=zemi=zeliang=zeme naga,Inpui,Thangal,Tangkhul dialect,Lushai mizo,Mara=lakher,Lai=pawi=hakha chin=lai chin,Ralte,Paang=pang,Pangkhua=pankhu,Bawm=bawm chin,Reang=bru=riang=kaubru,Halam=kaipeng=ranglong,Mog=marma=mogh,Darlong,Jamatia,Noatia,Chittagonian,Sylheti=sileti=syloti,Dhakaiya Bengali=bangal bhasha=bangal,Ghoti,Rarhi=rarhi bengali,Varendri,Kamrupi=kamrupi assamese,Goalpariya=goalparia,Barpetia,Nalbaria,Ahom=tai ahom,Tai Phake=phake,Tai Aiton=aiton,Tai Khamti=khamti,Khamyang,Turung=tai turung,Singpho=jingpho=singpho jingpho,Tangsa=tase=tangsa naga,Nocte=nocte naga,Wancho=wancho naga,Tutsa,Chang=chang naga,Chokri=chakhesang=chokri naga,Khezha=kheza=kuzhami,Kuzhale,Rengma=rengma naga,Pochuri=pochury,Sangtam=sangtam naga,Yimkhiung=yimchunger=yimchungru=yimkhiungru,Khiamniungan=khiamngan,Tikhir,Makury,Mzieme=mzieme naga,Mongsen Ao=mongsen=chungli=chungli ao,Galo=gallong,Tagin,Hill Miri,Bangni,Puroik=sulung,Bugun=khowa,Hruso=aka=hruso aka,Miji=sajolang=dhammai,Koro=koro aka=koro language,Sherdukpen,Sartang,Monpa=tawang monpa=dakpa,Tshangla=dirang monpa=tshangla monpa,Kalaktang Monpa,Lish=chug=lishpa,Memba,Khamba,Idu Mishmi=idu=mishmi=idu mishmi language,Digaro=taraon=digaru mishmi,Miju=kaman=miju mishmi,Zakhring=meyor,Milang,Minyong,Padam,Bokar=bokar adi,Lisu=yobin,Sherpa,Limbu=yakthung,Rai=bantawa=kirat,Tamang,Gurung=tamu kyi,Magar=mangar,Newari=newar=nepal bhasa,Sunuwar=mukhia=koinch=mulmi,Bhujel=bhujel khaling=thami,Yakkha,Dzongkha=drukpa,Kiranti,Toto=toto language,Dhimal,Santhali dialect,Alipur Sign Language,Naga Sign Language=naga hills sign language,Madhura,Sidi=siddi=habsi,Kutchi bhasha,Marwari dhatki=dhatki=thari,Odki=od,Vaagri Booli=vagri boli=vaagri boli=narikurava=hakki pikki=narikuravar,Sansi=sansiboli=bhantu,Kanjari,Domari=dom,Kusunda,Chinali,Pashto=pathani=pashto kashmir,Farsi hindustani,Pattani bhil=patelia,Rathwi=rathvi=rathwi bareli,Noiri,Mawchi=mavchi,Bauria,Lohari=gade lohar=gaddi lohar,Sauria Paharia=sauria,Mal Paharia=mal paharia language,Rajbangsi nepali,Old Tamil=sangam tamil=chentamil=sentamil,Old Kannada=halegannada=hale kannada,Apabhramsa=apabhramsha=apabhramsa language,Maharashtri=maharashtri prakrit,Shauraseni=sauraseni=shauraseni prakrit,Ardhamagadhi=ardha magadhi,Gandhari=gandhari prakrit,Magadhi prakrit,Paishachi=paisaci,Brajabuli=brajavali=brijbuli,Sadhukkadi=sant bhasha=sadhukadi,Sadhu bhasha=chalit bhasha,Rekhta=rekhta urdu,Hindavi=hindui=dehlavi,Harappan=indus=indus valley language=indus script,Manipravalam=manipravala,Old Malayalam,Grantha,Modern Hindi=shuddh hindi=manak hindi=standard hindi,Sambalpuri dialect,Jharkhandi,Karmali,Bhaca,Kudukh,Kodagu dialect,Baghati,Kochila tharu,Yemma,Kinnauri dialects=sumcho=shumcho=jangshung,Gahri=bunan=tinani=gondla`
},
{
  id: 'instruments', ask: 'Name an instrument used in Indian music', drop: ['instrument'],
  vague: ['drum', 'drums', 'string', 'horn', 'pipe'],
  mix: {
    groups: {
      style: 'electric,electronic,acoustic,digital,bass,mini,baby,big,large,small,tiny,giant,bamboo,wooden,wood,steel,brass,bronze,copper,silver,gold,clay,leather,plastic,carbon fiber,folk,temple,tribal,classical,carnatic,hindustani,punjabi,bengali,gujarati,rajasthani,kashmiri,assamese,manipuri,kerala,tamil,telugu,odia,marathi,goan,nepali,santhali,naga,mizo,khasi,garo,double,triple,left handed,right handed,twelve string,six string,seven string,travel,concert,bowed,plucked,slide,tenor,soprano,alto,ladies,gents,male,female,solo,hand,stick,indian,desi,ancient,miraj,scale changer,portable'
    },
    fillers: 'drum,drums,horn,flute,bells,bell',
    rules: [['native', 'style', 'base'], ['native', 'native', 4]]
  },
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
5|Panchamukha vadyam|panchamukha vadyam,kudamuzha,panchamukha vadya,kudamula|A five-faced temple drum
2*|Drum kit=drumset=drum set=drums set,Piano accordion=accordion=accordian
3*|Swarmandal harp=harp,Trumpet,Trombone=euphonium,Cello=violoncello,Viola,Banjo,Ukulele=uke,Bass guitar=bass=electric bass,Acoustic guitar=classical guitar=spanish guitar=twelve string guitar,Hawaiian guitar=lap steel guitar=lap steel,Bongo=bongos=bongo drums,Congo=conga=congas,Maracas=shaker=egg shaker,Triangle=ting ting=triangle bell,Xylophone=glockenspiel=marimba=vibraphone=metallophone,Cowbell,Harmonica=mouth organ=mouthorgan,Whistle=seeti=siti,Hand claps=clap=claps=taali=clapping,Drum machine=roland tr 808=tr 808=808,Octapad=octopad=roland octapad=handsonic=drum pad,Saxophone alto,Bagpipe=bagpipes=mashak=masak=mashak been=titti=shruti upanga,Oboe,Bugle=bigul,Djembe=darbuka=doumbek=darbouka,Cajon,Handpan=hang drum=hang,Gong=thali gong=ghadiyal=ghariyal=jhalar,Organ=pump organ=hammond organ,Santur persian,Oud=ud,Lute=kinnari lute,Recorder=nai=ney,Piccolo,French horn=horn section,Tuba=sousaphone=susaphone,Electronic tanpura=electronic tambura=digital tanpura=shruti,Electronic tabla=digital tabla=taalmala=tabla machine=radel,Voice=vocals=konnakol=human voice=beatbox=bol
4*|Sitar bass=electric sitar=coral sitar=zitar=bass sitar=baby sitar=studio sitar,Nal=dholki nal=naal dholak,Baya=bayan=dagga=dayan=dayan tabla,Tabla tarang=tablatarang,Tasha tarang=mridanga tarang,Kashtha tarang=kashtatarang=kastha tarang=kath tarang,Loh tarang=nal tarang,Ghungru tarang,Double violin=double necked violin=ten string violin=electric violin=five string violin=shankar violin,Hansa veena=hamsa veena=satvik veena=shankar guitar=chaturangui=gandharvi=anandi=pushpa veena,Sagar veena,Navachitra veena,Triveni veena=triveni,Electronic veena=digital veena,Slide veena,Kachapi veena=kachhapi=kacchapi=kachua sitar,Kinnari veena=kinnari=kingri=kinnera=kinnera veena,Pinaka veena=pinaki veena=pinaka,Ektantri veena=eka tantri=ghoshaka=ektantri=brahma veena,Alapini veena=alapini,Chitra veena ancient,Saptatantri veena=vipanchi veena=vipanchi=parivadini,Mattakokila=mattakokila veena=yazh=yaal=makara yazh=yal=sengotti yazh=seeri yazh,Ranjan veena=ranjani veena,Tritantri veena,Naga veena=nagavina,Bobbili veena,Dhrupad rabab=seni rabab=rababi rabab=seniya rabab,Kashmiri rabab=kabuli rabab,Tarshehnai=taar shehnai,Mandar bahar,Israj,Mayur veena,Chikara=chikari,Sarangi sindhi=sindhi sarangi=gujratan sarangi=jogia sarangi=dhani sarangi=dhadd sarangi=joogia sarangi,Dhadd=dhad=dhadh,Jhika=jhaanjh=jhanjh=jhallari=jhallari,Pakhavaj jori=jori=jodi,Dhol tasha=dhol tasha pathak,Sheet dhol,Khanjari=khanjani=khanjri=ghera=halgi drum,Daf kashmiri=dafla=daphla=duffli,Ghumot goa,Dhumal=dhumsa,Matki=ghada=garha=noot=nut=matka drum=mudki,Thali=bronze plate=kansya=kansa=kansi=kansar,Lota,Chamacha=spoons=chammach=spoon,Damaru buddhist,Udukku kerala,Temple horn=kahale=kahali=kahal,Nadaswaram ottu=ottu=sruti ottu,Kuzhal flute=pillangovi=pullankuzhal=pillana grovi=murali=muralika=vamsi=vanshi=bansi=banshi=basi=bahi=bahi flute,Chinese dizi=dizi,Pan flute=panpipes=gensong,Jew's harp=jews harp=jaw's harp,Changu=changgo,Taal tarang,Taalmala
5*|Panchavadyam=pancha vadyam,Timila=thimila,Thakil,Idakka=edakka=edaykka,Chengila=chenkila=chengala=chengilam=semakkalam=semmankalam=jagate=jaghanta,Kurunkuzhal,Mizhavu=mizhav=mizhavu drum,Pulluvan kudam,Nanthuni=nanduni=nandurni,Onavillu,Para=para drum,Thudi=tudi,Thakil thavil,Veekku chenda=uruttu chenda,Ezhupara,Arabana=arabana drum=aravana,Mukkal,Milavu,Marappani=mara pani=toppi maddalam=suddha maddalam=chenda maddalam,Villadichampattu,Thappattai=thappattam=tappattai=thappu tamil,Thamukku=tamukku=thandora=dandora,Urumi melam naiyandi,Naiyandi melam,Satti=chatti,Pampai=pambai drum=pamba,Kundalam=kundalam cymbal,Thiruchinnam=tiruchinnam=ekkalam=ekkalam horn,Sangu=valampuri shankh=valampuri conch,Nagara temple=murasu=murasu drum=murajam=muracu,Perikai=perigai=berikai,Surai=suraimaram=surya pirai=suryapirai=chandra pirai=chandrapirai,Udal=udal tamil,Kirikatti=kirikkatti=kiri katti,Thavandai=davandai=davandai drum,Kothu mani=chendai,Semakalam,Salangai bells=gejje=gajje=gejjai=kirukala,Kombu tamil,Mugavinai=mukhaveenai=magudi=makudi=pambatti kuzhal=nagasara,Nedunkuzhal,Mohori=mohuri=mahuri=mahuri odisha=muhuri=mori,Tharai=tarai=ekkalam tharai,Yektar=tuntune=tuntuna=tuntina=thunthuna=tun tuna,Chowdike=chaundke=choundke=choundak=chaudike=chowdki,Shruti petti,Dollu=dollu drum=dolu,Tamate=thamate=tamte=tamate drum,Nagari=nagari karnataka,Karadi majalu=karadi=karadi drum,Samel=sambala=samela,Chande maddale,Dudi kodava=dudi=dudikottu,Kombu kottu=kodava kombu=volaga=valaga,Kamsale=beesu kamsale=kamsale cymbals,Jagate bell,Gummata=gummeta=gummate=burra=budike=gummati,Dakki=dakki drum=jamukulu=jamidika=jamuku=jamukulu,Runja=runza=runja drum,Dappu telugu=palaka dappu=dappulu,Dolu telugu=doolu=ramadolu=ramadolu,Tasha telugu=tasa telangana=marfa=marfa drum=daff marfa,Kinnera telangana,Tillana,Burrakatha tambura=burra katha tambura=guntala,Sannai=sannayi=sanai choughada=sundari=sundri=sunadri,Tutari bugle,Halgi drum,Dimadi=dimdi drum,Lezim=lezim instrument=lezium=lejhim,Chaughada=choughada=chaugada,Dholki marathi=pavri=pawari=pavari=pavri flute,Tarpa=tarpi=tarpo=tarpa warli,Ghangli=ghangali=ghangli string,Kingri maharashtra,Tal marathi=chipli=chiplya clappers=chipri=chipdi,Sambal gondhal,Kahala odisha,Taasa,Ghumat arati=shamel=shamel goa,Kansallem=kansale=kasale=kasallem,Surta=surt=shenai goa,Mhadalem=madlem=madalem,Zagor drum,Nagado=nagada gujarati,Manjira gujarati=kansi joda=kansijoda=jhanjh gujarati,Bhungal=bhungal bhavai,Jodiya pava=jodia pawa=satara=satara flute=donal=doneli=do nali=donal flute,Santar=surando=surando kutchi=surindo,Gado gadulu=ghado,Boreendo=borrindo=borindo,Mugarman=mugharman=mugarman siddi=mushira=musindo=misr kanga=mai mishra=malunga=malunga siddi,Murli rajasthani=murli flute snake,Kamaicha manganiyar,Morchang rajasthani,Jantar=jantar gujari=gujari veena=bin veena=jantar rajasthani,Rawanhatta=ravan hatta=ravanhathho,Apang=bhapang mewati=apang drum=premtal=tuntuna rajasthani,Garasiya drum=naupat=naubat=nobat=noubat,Bankiya=bankia=bankya=barghu=bargu,Algoja rajasthani,Nad=narh=nar flute=nadh=nar=nad flute,Tarpi rajasthani,Kundi drum=kundi,Dhak rajasthani=dhaak=dera=derun=dero=dehru=dairu,Chang=chang drum=dhap=daph=daph drum=dhaph,Tasha rajasthani=mada=maandal=mandal=mandar=mandar drum=mandal drum,Ghera rajasthani,Rawaj=ravaj,Duko=dukko,Chautara=tandura=tandoora=chau tara=nissan=veeno=tamburo=chautaro=tamburo sindhi,Surnai=surnai flute=sharnai,Surmandal rajasthani,Ghuralio=ghuraliyo,Sringi=singi=singa=singha=sring=shringa=shringi,Sankh,Kato=gaddu=gadwa=gadva=gagar=garha punjabi=gharha,Supp=kato punjabi=dhadd punjabi,Toombi=tumba=tumba punjabi=tumbi punjabi,Dhadda,Jori flute punjabi=vanjhali=wanjli=vanjli=vanjali,Sirinda punjabi=sarinda sikh=saranda,Rabab firandia=firandia rabab,Taus sikh,Tanpuri=tanbur,Khol punjabi=nagara sikh=ranjit nagara=ranjit nagada,Been baja,Hurka=hudka=hudkka=hurki=hurukka=huruk=hudukka,Damau=dhol damau=damaun=damao,Ransingha garhwali=turri=turhi garhwali=bhankora=bhankor=bhonkora,Binai=vinai=binai uttarakhand,Jhangora,Jaunya murali=jaunya=algoja kumaoni=joyan murli,Bhana=bhanu=kansi thali=ghanto=ghadiyal himachali,Karnal himachali=karnaal=karanaal,Dhons=dhaunsa=dhons drum=gujju=doru=daoru,Nagara himachali,Khanjari himachali,Dhantal=dhantaal,Rubana=ruman=rumana himachali,Gramyang=graiming=dopunga=dafale=gyalshang,Kokatha=kokata,Riskhi,Santoor kashmiri=shatatantri veena=shata tantri veena=shatatantri,Saaz kashmiri=saz=saz kashmir=setar=sehtar=kashmiri sehtar,Wasul=wasul drum=dokra=dukra=dokra kashmiri,Swarnai=surnai kashmiri=surna=surna ladakhi,Noot kashmiri=gagar kashmiri,Not kashmiri,Daman=daman drum=daman ladakhi=damman,Piwang=piwang ladakhi=pi wang,Dranyen=damnyen=dramyin=dranyin=dramnyen=kopong=dramnyen ladakhi=damyan,Khakong=kha khong=khakong jew harp,Lingbu=lingbu flute=lingu,Gyaling=gya ling=gyaling shawm=jaling=gyalin,Kangling=kang ling=rkang gling=kangdung=thigh bone trumpet,Silnyen=silnyan=sil snyan=rolmo=bub chal=bub=bhub=bup,Nga=nga drum=lag na=chhoe nga=nga chen,Drilbu=dril bu=dorje drilbu=tibetan bell=tingsha=tingshag=singing bowl=tibetan singing bowl=singing bowls,Dungkar=dung dkar=dungkar conch,Yangjey=yang jey=yangchin=yang qin=yangqin,Tungbuk=tungbuk lepcha=tumbok=tum buk=popatek=pantong palit=puntong palith=satsang=satsang lepcha=pumton pulit=palith=nyibryoh palith,Madal nepali=maadal,Murchunga=binayo=binayo nepali=machunga,Sarangi nepali=arbajo=aarbajo,Tungna nepali,Damphu=damfu=dhampu=damphoo,Chyabrung=chyabrung limbu=ke limbu=chyabhrung,Dhol nepali=dhimay=dhime=naumati baja=panchai baja=panche baja=narsingha nepali=karnal nepali=damaha=damaha nepali=jhyali=jhyamta=jhurma,Khaijadi=khainjadi=khanjadi,Dhak bengali=dhak dhol=joydhak=jaidhak=jay dhak,Kansor=kansar ghanta=kasor=kashor=kashi bengali=kanshi=kasi=kanser,Sri khol manipuri,Srikhol,Dugdugi=dug dugi=dugi=dugi bengali,Anandalahari baul,Dotara bengali,Ektara baul,Swaraj=swaraj dotara,Sarinda bengali=sarenga=sarangi santal,Banam=huka banam=dhodro banam=dhodro=banam santhali=dhodra banam,Tirio=tiriyo=tiriau=tiryo=tirio flute,Tumdak=tumdah=tumdak santali,Tamak santhali,Sakwa=sakwa horn=sakua,Singha santali,Ghanta badya,Dhumsa bengali,Gopijantra=gopijontro=gopi jantra=khamak bengali,Premjuri=prem juri=prem juri bengali=karatal bengali=mandira=mondira=jhajhar,Noakhali dhol,Bena=bana=bana instrument=bena rajbanshi=bena goalpara,Nagra jharkhandi=nagera=nagara jharkhand=dhak jharkhandi=dhamsa jharkhand=dhamsa madal,Thesaka=thasak=tuila=tuila jharkhandi=tohila=kendra=kendera=kendra jharkhandi=bhuang=buang=vyang=bhuang santhali,Murali jharkhandi,Bheri=bher=bher jharkhandi=ranabheri=ran bheri=rana bheri,Madanbheri=madan bheri,Danka=danka drum=dundubhi=dundubi=dundhubi,Kahali baja,Gini odisha=gini=ghumura=ghumura drum=ghumra=ghumra drum=daskathia=dasakathia=das kathia=ramatali=dasakathi=pala mridanga=changu odisha=changu drum odisha=dhudhuki=dhuduki=kendera odisha=tamak odisha=nisan=nisan drum=nisan odisha=nishan=nisaan=turi=veri=dhap odisha=jodi nagara=mardala=mardal=mardala odisha,Mahuri odia,Kubja=kubja odisha,Gogona assamese,Toka=toka assamese=bamboo clapper=bahar toka=hatutuli=hatutuli bihu,Xutuli=sutuli=xutuli assamese=sutuli bihu,Dhol assamese=bihu dhol=dhepa dhol=dhepa=bordhol=bor dhol=joi dhol=joydhol,Taal assamese=bortaal=bor taal=bhortal=bhor tal=bhortaal=khutitaal=ramtaal=khuti tal=ram tal,Nagara assamese,Dobaa=doba=doba assam=bor doba=daba,Kaliya=kali=kaliya assamese=kaaliyaa,Bin assamese=been assam=bin assam,Mridanga assam,Kham=kham bodo=kham drum=kham drums,Sifung=siphung=cifung=sifung bodo=sifung flute,Serja=serja bodo,Jotha=jotha bodo=khawang=khawang bodo,Muri dimasa=muri wathisa=muri tisa=muri,Khram=khram dimasa=khram drum,Tharkha=thorka=tharka,Cheng burup=cheng karbi=cheng=chengpongcherop=kum karbi=kum li=kumli=kum longpong=muri tongpo=muri so,Gungang=dumdum mising=dumdum=ejuk tapung=ejug tapung=ejuk tapunga=derki tapung=gumrag dhol=tumbo tapung=tumbo=lenong=lenong gungang,Pung=pung cholom drum=meitei pung=meitei dhol=manipuri mridang=pung drum=dhol cholom drum=yai pung=langden=langdeng=lang deng=yaibung,Pena manipuri,Kartal manipuri=kartal cholom=mandila=senbung=ramtal=jhal manipuri=mangkang,Moibung=moibung conch,Tingteila=tingtelia=tingteila tangkhul=tala=sipa=tala trumpet=phung=marali=marali horn=talla=talla horn,Khung kom=khung=khuang=khuang mizo=khuang drum,Rosem=rusem=rawchhem=raw chhem=goshem=gosem=gosem kuki,Tingtang=ting tang=tingtang mizo=tang tang=lemlawi=tuiumdar=tuium dar=bengbung=beng bung,Dar=darkhuang=dar khuang=darbu=darmang=dahpi=dah pi=daribu=dar bu=dahbu,Phenglawng=phenglong=theihle=theile=mautawtawrawt=mau tawtawrawt=tawtawrawt=tumphit=tumphit mizo=hnahtum=buhchangkuang=talhkhuang,Chawngpereng=sumui=sumui flute=kham tripuri=chongpreng=chong preng=chongpreng tripuri=sarinda tripuri=dangdu=dangdu tripuri=dangdoo=uakhrap=wakhorop=uakhrap reang=lebang boomani=lebang=lebangti,Hengrang=khengrang=dhuduk=dhuduk chakma=khengarang=hengarang chakma=bajhi chakma=shinga chakma,ksing kynthei=ksing shynrang=ksing=ksing bom=ka bom=nakra khasi=bom drum=ka nakra=padiah=ka padiah,Besli=besli flute=sharati=tanglod=ka tanglod=mieng=ka mieng=ka sharati,Maryngod=marynthing=ka maryngod=ka marynthing=saitar=saitar khasi=duitara khasi=maryngot=ka duitara,Shyngwiang=shyng wiang=kynshaw=kyn shaw=ka kynshaw=turoi=ka turoi,Tangmuri khasi=tangmuri shawm,Dama=dama garo=dama drum=garo dama=kram=kram garo=kram drum=rang=rang garo=rang gong=chigring=chigring garo=dotrong=dotrong garo=gongmina=gongina=adil=adil garo=adil horn=otekra=bolbijak=illep=sengki=bangsi rosi=nagra garo=nadik=nadik garo,Log drum=naga log drum=sungkong=singkong=songkong=sungkong ao=log drum naga=khum=kham konyak=ham konyak=shem konyak,Tati=tati angami=tati naga=libuh=libu=libo naga=mhasitiiy=mhasitiiy angami=theku=theku angami=theku naga,Asem=asem ao=asem drum=mithun horn=mithun horn naga=bamboo mouth organ=naga trumpet=bamboo trumpet=kongki=kongki ao=jemji=jemji ao=tsungremong drum=petu=petu chakhesang=heka=heka drum=ghathuvu=chuluo,Yoksha=yoksa=yoksi=yoksha adi=ponung sword=dumdum adi=marbung=derki=gamgok=gunggang=gunggang nyishi=pempa=pempa arunachal=lubu=ludu=tapu=rabo=eloo=luda=khrang=khrang bin=kombu yamyo=dhao instrument,Bagh drum=sabhat=burburi=burburi drum=charchari=charchari friction=gupi,Ghugra=ghughra=ghughroo=payal=paijan=paijna=paizeb=pairi=payal bells=anklet=anklets=jhumke=chhagal,Bangles=chudi=choodi=chudiyan,Dandiya=dandiya sticks=dandiya stick=kolattam sticks=kolattam kolu=kolu kattai=kol=kolata sticks,Talam cymbals=ilaithalam=jalra=jaalra=jalra cymbals=nattuvangam=nattuvangam cymbals=nattuvangam talam=brahma talam=brahmatalam=brahma tala=kuzhitalam=kuzhi thalam=kuzhithalam=kaimani=kai mani=kai silambu=silambu=chilambu=chilambu anklet=salambu,Chipla=chiplakalu=chipla telugu=chirutalu=chirutalu telugu=chidatalu=chidathalu=chidutalu=kartal telugu=chekka bhajana=chidatal,Andelu=muvvalu=muvva=gajjelu=gajjalu,Conch shankha panchajanya=panchajanya=panchjanya=devadatta=devdutt conch=paundra,Ghatika=ghadiyal bell,Sursanga=surasanga=sur sanga=sursangar=sur chain=surchain=sur chayan=tarab ka sitar=mahati=mahati veena=sur rabab=surrabab=sur rabab=sur veena=dilbahar=nagphani=nag phani=naagphani=nagphani horn=sur sota=sursota=sur sotta=surshringar,Dhanbansuri=venu flute carnatic=eight hole flute=tippera flute=tipra flute=tipperah flute=bass flute=bass bansuri=shankha bansuri,Shankar jaikishan clarinet=bulbultara,Piano harmonium=scale changer harmonium=scale changer=sanhita harmonium=samvadini=samvadini harmonium=portable harmonium,Omnichord=electronic swarmandal=geoshred=geo shred=ableton push=seaboard=roli seaboard=theremin=turntable=turntables=midi controller=tb 303=jupiter 8=jupiter-8=moog=vocoder=clavioline=univox=univox clavioline=combo organ=solovox=mellotron=accordion bollywood=synthesiser`
},
{
  id: 'dances', ask: 'Name an Indian dance form', drop: ['dance', 'nritya', 'folk', 'naach', 'dancing'],
  reject: ['tango'],
  vague: ['classical', 'folk', 'folk dance', 'classical dance', 'stick dance'],
  mix: {
    groups: {
      style: 'hip hop,hiphop,jazz,contemporary,modern,salsa,tap,ballet,flamenco,house,locking,popping,breakdance,break,breaking,krump,freestyle,street,urban,fitness,zumba,aerobics,pole,tango,waltz,ballroom,latin,swing,disco,techno,edm,rock,pop,k pop,kpop,afro,afrobeats,irish,line,belly,bachata,kizomba,twerk,voguing,semi classical,cyr wheel,aerial,yoga,wedding,sangeet,mehendi,lyrical',
      place: 'punjabi,gujarati,rajasthani,bengali,tamil,telugu,kannada,malayali,kerala,marathi,maharashtrian,odia,assamese,goan,kashmiri,himachali,haryanvi,bihari,nepali,punjab,gujarat,rajasthan,assam,odisha,tamil nadu,karnataka,maharashtra,goa,manipur,nagaland,mizoram,tribal,village,temple,harvest,traditional,indian,desi,south indian,north indian,mens,womens,men,women,solo,group,couple,partner,classical,folk'
    },
    rules: [['native', 'style', 3], ['native', 'native', 4], ['native', 'place', 'base']]
  },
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
5|Tandava|tandav,shiva tandava,thandavam|Shiva's cosmic dance
2*|Belly dance=belly dancing=bollywood belly,Semi classical=semi-classical dance=semi classical dance,Indian contemporary=contemporary indian=contemporary=indian fusion=fusion,Classical bollywood=filmi classical
3*|Dhunuchi=dhunuchi naach=dhunuchi nritya,Dappankuthu=dappan kuthu=kuthu=kuthu dance=tapanguchi=dappankoothu,Nagin dance=nagin=naagin=naagin dance,Baraat dance=baraat=barat dance,Mujra=mujra dance=nautch=tawaif,Item number=item song=item dance,Teen maar=teenmaar=teen maar dance,Ganpati dance=lezim tasha=visarjan dance,Naatu naatu=nattu nattu=naatu,Chaiyya chaiyya,Garba dandiya=dandiya garba,Bhangra hip hop=urban bhangra=bhangra fusion,Jingo=jhingat=zingaat
4*|Dogri bhangra,Lungi dance,Bollyhop=bolly hop=bollywood hip hop=hip hop bollywood=desi hip hop,Bollyrobics=bollyx=masala bhangra=doonya=bhangra aerobics=bollywood zumba=bollywood fitness,Tollywood dance=tollywood=kollywood=mollywood,Harikatha=hari katha=harikatha kalakshepam,Tribal fusion=odissi fusion=kathak contemporary=contemporary kathak=kathak fusion,Kalaripayattu=kalari=kalaripayat=kalari payattu,Gatka=gatka punjabi,Mallakhamb=mallakhamb dance=malkhamb,Yoga dance=yogic dance,Navanritya=nabanritya=navanritya bengali=creative dance=uday shankar style=uday shankar=creative indian dance,Rabindra Nritya=rabindranritya=tagore dance=rabindra nritya natya=nritya natya,Sufi=sufi whirling=sufi dance=dhamaal=sufi kathak,Kirtan=kirtan dance=keertan=kirtan bengali=hare krishna dance=sankirtan=sankirtana,Temple dance=devadasi=devadasi dance=sadir=sadir attam=sadirattam=dasi attam=dasiattam=chinna melam,Warli=warli dance=tarpa dance=tarpa=tarpha nach=tarpa nritya,Puppet dance=puppetry=kathputli=kathputli dance=bommalattam=bommalaattam=tholu bommalata=togalu gombeyata=tholpavakoothu=pavakoothu,Ramlila=ram leela=ramleela=ram lila,Krishnattam=krishnanattam=krishnattam kerala,Ashtapadi attam=ashtapadi
5*|Bhagavata mela=bhagavatha mela=bhagavata mela natakam,Kuravanji=kuravanji dance=kuravanji tamil,Nangiar koothu=nangiarkoothu=nangyar koothu=nangiyar koothu,Chakyar koothu=chakyarkoothu=chakiar koothu,Prabandham koothu,Padayani=padeni=padayani kerala,Mudiyettu=mudiyett=mudiyettu kerala,Thirayattam=thira=thirayattam kerala,Kaliyoottu=kaliyuttu=kaliyoottu kerala=kali oottu,Thitambu nritham=thidambu nritham=thidambu nritha=thitambu,Garudan thookkam=garudan thukkam=garudan parava=garudan thookam,Arjuna nritham=arjuna nrityam=mayilpeeli thookkam=mayil peeli thookam,Poorakkali=pooram kali=poorakali,Parichamuttukali=parichamuttu=paricha kali=parisa kali,Velakali=vela kali=velakali kerala,Kolkali malabar,Vattakkali=vattakali=vattapattu=vatta paattu,Chavittu nadakam=chavittunadakam=chavittu natakam,Kummattikali=kummatti kali=kummatti=kummattikkali,Kakkarissi natakam=kakkarishi natakam=kakkarissi,Kanyarkali=kanyar kali,Sarpam thullal=sarpam thullal kerala=pulluvan thullal=nagakali=sarpa thullal,Kuthiyottam=kuthiyottam kerala,Kaduva kali,Kurathiyattam=kurathi attam=kurathiyattam,Thumbi thullal=thumbithullal,Tappu mela kali,Panappattu,Mangalam kali=mangalamkali,Ezhamathukali=ezhamathu kali,Lakshadweep dance=lava dance=lava=parichakali=ulakkamut=kolkali lakshadweep=lava lakshadweep,Paambattam=pambattam=pampattam=pambu attam=paampu attam=pampu attam=snake dance tamil,Karadi attam=karadiattam=bear dance=karadi aattam,Kaalai attam=kalai attam=maadu attam=bull dance=eruthu attam=basavanna aata,Aali attam=aaliyattam=giant dance=aali aattam,Vedala attam=betal dance=vedalai attam=pei attam,Kaliyal attam=kaliyal aattam,Devarattam=devarattam=devar attam=deva attam,Chakkai attam=chakkaiyattam=chekkai attam=sakkai attam=sakkai kuchi attam,Sevai attam=sevaiyattam=sevayattam,Thappattam=thappaattam=tappattam=tappattam tamil,Kaliyattam tamil=kali attam=kaliattam=kaliyal=kazhiyal attam=lezim tamil=kaliyattam,Kai silambu attam=kai silambattam=kaisilambu attam=silambu attam,Urumi attam=urumi dance,Dummy horse=dummy horse dance=poikkaal kuthirai aattam=marakkal attam=marakal attam=marakkaal aattam=stilt dance=stilts dance=gedi dance=gedi=gendi=gedi nach=gendi nach,Villu pattu=villu pattu=villu paattu,Bhajanai kolattam=pinnal kolattam=pinnal kolattam=kolannalu=jada kolattam,Purava attam,Badaga dance=badaga attam=toda dance=toda,Kumari attam,Garagalu=garaga=garagalu andhra=garaga nrityam=garakalu,Butta bommalu=butta bomalu=butta bommala=tanuku dolls dance,Tappeta gullu=tappetagullu=thappeta gullu=tappeta gundlu,Veeranatyam=veera natyam=virabhadra dance=veerabhadra natyam=veeranatyam andhra,Dappu=dappu nrityam=dappu dance=dappu vaidyam,Chindu bhagavatam=chindu bhagavatham=chindu yakshaganam,Oggu katha=oggu katha=oggu dolu=oggu dollu=oggudolu,Burra katha=burrakatha=burra katha andhra,Veedhi natakam=veedhi natakam=veedhi natakamu,Gusadi=gussadi=gusadi dance=gussadi gondi=dandari=dhandari=dandari gusadi=dandari dance,Mathuri=madhuri dance=mathuri telangana=madhuri,Koya dance=perma kok=kommu koya=kommu dance=kommu koya dance=bison horn dance koya,Kolattam telugu=kolannalu,Bathukamma dance=bathukamma,Bonalu dance=potharaju dance=pothuraju,Lambadi banjara=lambani dance,Siddi dance=sidi dance=siddhi=sidhi,Puli vesham=pulivesham=puli vesham=pulijudam=huli kunitha=pili nalike=pilinalike=pili yesa,Urumulu=urumula nrityam=urumula naatyam=thunder dance,Golla kalapam=gollakalapam=golla suddulu=gollasuddulu,Keelu gurralu=keelu gurram=keelugurralu=keelu gurram dance,Simhanandini=mayura kavutvam=tarangam=kuchipudi tarangam,Pagati veshalu=pagati vesham,Bayalata=bayalaata=doddata=dodata=sannata=doddata karnataka=mudalapaya=moodalapaya=mudalpaya,Buta kola=bhuta kola=bhoota kola=bhootha kola=bhuta aradhane=nema nritya=daivaradhane=kola nema,Nagamandala=naga mandala=nagamandala dance=nagaradhane=dakke bali=dakkebali=naga darshana,Aati kalenja=aatikalenja=ati kalanja=kalenja,Karangolu=karangolu tulu=karangolu dance=madira=madira dance=mayitty=siddavesha=siddavesa=purusha vesha=jogi purusha=kanyapu,Veeragase=veera gase=veeragase kunitha=veerabhadra kunitha,Kamsale=beesu kamsale=kamsale nritya=kamsale dance,Puja kunitha=pooja kunitha=pata kunitha=patada kunitha=pata kunita=gorava kunitha=goravara kunitha=goravas=nandi kolu kunitha=nandidhwaja kunitha=nandi dhwaja=nandikolu=somana kunitha=somana kunita=somada kunitha=lingada birana kunitha=kangilu kunitha=kangilu=garudi gombe=garudi gombe kunitha=urimarammana kunitha=halakki kunitha=chittu mela kunitha=karaga kunitha=karaga dance=suggi kunitha=suggi=jaggahalige kunitha=jaggahalige=jaggalige,Kombaat=kombaata=kombatt=umathat=umathaat=ummathaat=ummathat=bolakaat=bolakat=bolak aat=bolakaata=peeliaat=peeli aat=pariakali=pariya kali=kodava dance=coorgi dance=kodava valaga=valaga dance,Joodu haligi=judu halige=joodu halige=judu haligi=halagi mela=halige majalu=karadi majal=karadi majalu=sambala dance=chowdike mela=chaudike mela=krishna parijatha=sri krishna parijatha=lavani karnataka=gigi pada=gee gee pada,Dasavatar=dashavatar=dashavatara=dasavatara=dashavtar=dahikala=bohada=bohada dance,Gondhal=gondhal dance=gondhali,Powada=povada=powara=pawada,Dhangari gaja=dhangari gaja dance=dhangari=dhangar dance=dhangar=gaja nritya=gajanritya=gaja dance=dhangari oviyan,Songi mukhawate=songi=songi mukhavate=sonki mask=songi mukhota,Povadas,Dindi=dindi dance=dindi vithoba=vitthal dindi=waarkari=warkari dance=waghya murali=vaghya murali=vaghya murli=vasudev dance,Kala dance=kala=dahi kala=gop kala,Jakhadi=jakhdi=jakadi=jakhadi nritya=balya dance=balya nritya=naman khele=naman=chitrakathi,Mangalagaur=mangalagauri dance=mangala gauri=zimma=jhimma=zhimma phugadi=bhondla=hadga=mangalagauri khel,Pavri nach=pavari nach=pavari=pavri dance=dhemsa=dhemsa dance=rela=rela dance=rela nritya,Kapil=naktya=nakata=adivasi dance=goff=goff dance=gauf=gof=goff goa=gof dance,Romat=romat goa=mell=mel=tonyamel=tonyamell=tonya mell=talgadi=talagadi=taalagadi=tonyamell goa=chowrang=chourang=chaurang=virabhadra goa=veerbhadra=veerbhadra dance=veerabhadra goa=morulem=morullo=morullem=hanpet=hanpeth=hanpett=kala goa,Jagor=zagor=jagar goa=jagor dance=perni jagar=perni jagor=zagor dance,Lamp dance=divlyan nach=divli nach=lamp dance goa=diva dance=diya dance=divli dance=divlya nach=deepam dance=samai nritya=samayi nritya,Kunbi=kunbi geet=kunbi dance=kunbi song dance=kunbi nritya,Mussal=mussal khel=musal khel=mussal dance=musal dance=mussoll khel=mussoll,Ranmale=ranamale=ranmalem=ran male,Corridinho=corridinho goa=portuguese dance goa=vira=vira dance=malhao=cha cha goa=mazurka goa,Bhandap=bhandap dance=intruz dance=ghodemodni=ghodemodini=ghode modini=bharma veera=bhirabhaddra,Raas gujarati=dandiya raas gujarat=mishra raas=ras gujarati=gop raas=gof guthan=gof gunthan=gof guthan raas=tali raas=mer raas=mer ras=maher raas=maniyaro=maniyaro raas=maniyaro ras=mer dandiya raas=mer no raas=manihara raas=manihara=athingo=athingo raas,Garbi=garbo=garbi gujarati=tran tali garba=be tali garba=beth garba=betha garba=dodhiyu=dodhiya=dodhiyo=hinch=heench=hinch dance=hinch gujarati=popatiyu=panchiya=sanedo=dakla=sanedo dance=dakla dance=hudo=hudo dance=huda=huda raas=hudo raas=rasada=raasada=raasda=rasda,Padhar=padhar nritya=padhar dance=manjira nritya=manjira dance=manjira raas,Dangi nritya=dangi dance=dangs dance=dangi naach=chalo dangi=pyramid dance,Mandavi nritya=mandvi=mandvi dance=mando jag=rathwa ni gher=rathwa dance=rathwa gher=rathva=rathwa holi dance=gheraiya=gheriya=gher=gair=gair dance=ger=dandi gair=geendad=gindad=gindar=ginder=ger dance=geendar=ginad,Bhavai gujarati=bhavai folk theatre=bhavai vesh=ashva nritya=ashwa nritya=marcho=marcho dance=tippani nritya=gagari=matukadi raas=matukdi,Ghumar rajasthani=jhumar ghoomar=ghoomer dance,Kalbelia dance rajasthani=kabeliya=kalbeliyan=pungi dance=been dance=sapera dance,Kachchhi ghodi=kacchi ghori=kacchi ghodi dance=kachchi ghori,Chakri=chakri dance=chakari=chakri hadoti=charkula=charkula dance=charakula=charkula nritya=charkula mathura,Fire dance=agni nritya=jasnathi=jasnathi dance=jasnath fire dance=siddh fire dance=agni dance,Drum dance jalore=dhol dance=dhol dance jalore=jalore dhol,Walar=valar=walar garasia=walar dance=walar nritya=garasia dance=garasiya=garasia=loor garasia=mandal garasia=kood=mor garasia,Gavari=gavri=rai gavri=gavari dance=gavri dance=gawri=gavri bhil,Khayal=khyal=khyal theatre=tamasha rajasthani=swang=svang=saang=sang haryanvi=swang haryana=rammat=ramat=kuchamani khayal=turra kalangi=turra kalgi=maach=maanch=mach=maach malwa,Chang dance=chang nritya=dhaph dance=daph=daph dance=dhap dance=dhamal chang=dhamal haryanvi,Panihari=panihari dance=paniyari=panihari rajasthan=jhoria=jhoriya=lehariya dance=hichki=ghudla=ghudla dance=gudla dance=neja=neja dance=bam=bam rasiya=bum=bam dance=rasiya=rasia=rasiya braj,Phag=phaag=phag dance=phagan=phaagan=phalgun dance=holi dance=khoria=khoriya=khoriya dance=khodiya=khoria haryana,Loor=lur=loor dance=loor haryana=gugga=gugga dance=goga=goga dance=khor=gagor=ghoomar haryanvi=jhoomar haryanvi=ras lila haryana=chhathi=chhathi dance=chaupaiya=chaupaia=deepak dance=deepak nritya=ratvai=ratwai=been bansuri=been bansuri dance=bin baja haryana=teej dance=manjira haryanvi,Haryanvi=haryanvi dance=sapna choudhary dance,Kikli=kikkli=kikli dance=kikali=kikkli punjabi,Jhummar punjabi=jhumer=jhummer=jhumar sandalbar=malwai jhumar=jhummar,Luddi punjabi=ludi=luddi dance,Dhamal punjabi=dankara=dankara dance=danda=gatka danda=danda dance=jaago=jago=jaago dance=jago dance=dhamaal punjabi=naqal=naqqal=naklan=bhand punjabi=julli=julli dance=julli dhamal=jalli=toka dance=viyahula giddha=teeyan dance=teeyan giddha,Nati himachali=kullvi nati=kullu natti=mahasuvi nati=sirmauri nati=natti=kinnauri nati=naati himachali=karsogi nati=chauhari nati=lahauli nati=seraji nati,Dandras=dandaras=dandaras gaddi=dangi himachal=dangi chamba=ghurei=ghureyi=ghurahi=ghurehi=dangee=dandaras dance=gaddi dance=gaddi natti,Chham himachali=chhamma=rakshasa dance=demon dance himachal=rakshasa=karyala=kariyala=karyala theatre=bhagat himachal=thoda=thoda dance=thoda archery=thoda shimla=mala dance=kayang mala=kayang=crinkle dance=cringu=chhohara=chhohara nati=shunto=losar shona chuksam=losar shona chuksom=bakayang=bonyangchu=bonyangchu dance=jataru kayang=japro=jabro=jabro dance=jabro ladakhi=jhanjhar=jhanjar=jhanjar dance=jhainta=jhali=jhori=giddha parhaun=giddha pahari=giddha padhua=sen=sen himachal=rasa himachal=rasa,Harul=harul jaunsar=harul nritya=barada nati=barada nritya=harul dance=mandan=mandan jaunsar=jaunsari dance=rasau=tandi=tandi jaunsar=tandi nritya=tandi dance=jaunsari nati=ghumsu=ghumsu nritya=jhumelo=jhumailo=chaunfla=chounphula=chaunphula=chaufula=chaufla=chopati=chopati uttarakhand=thadya=thadya nritya=thadia=kedara=sarau=saraun=sarao=saraon=pauna nritya=pauna dance=barada=barada nati=dhurang=dhuring=dhurang dhuring=burans dance=ranbhut=ran bhoot=jagar=jaagar=jagar dance=pandav nritya=pandava nritya=pandav lila=pandavlila=pandava leela=mukhota nritya=mukhauta nritya=ramman=rammaan=ramman mask dance=baradi=hurkiya baul=hurkia baul=hudkiya baul=hurkiya boul=chancheri=chancheri dance=chanchri=chanchari=chanchadi=jhoda=jhoda dance=jhora chanchri=jhoda chanchari=jhodo=bhotiya dance=bhotia=bhotia tribal dance=bhagnol=bhagnaul=baiar=bair=nyoli=chholiya nritya=choliya nritya=kumaoni=garhwali=kumaoni dance=garhwali dance=kumauni dance=pahari dance=pahadi=pahari,Rouf kashmiri=ruff=roph=rouf dance=wanwun=hafiza=hafiza dance=hafiza nagma=bacha nagma=bachha nagma=bacha nagma=bach nagma=ladishah=wuegi nachun=wuegi nachun kashmiri=hikat=hikat kashmiri=hikat dance=jagarana=jaagarna=jagarna=jagrana=jagarana dogri=chajja=chhajja=chhajja jammu=phumenye=phumani=phumaniya=phummani=haren=haran jammu=heren=haren dogri=geetru=geetroo=geetru dance=benthe=gojri dance=gujjar dance=kudd=kud dance=fumenye=bhakh=surma=surma dogri=karak jammu=surma dance=sohari jammu=ghurair=ghurei jammu,Spao=spawo=spao dance=balti dance=shondol=shon dol=shondol ladakhi=shondol dance=koshan=koshan ladakhi=koshan dance=tukhston=alley yato=aley yato=alle yatto=brokpa dance=brogpa dance=lharna=lhamo dance=dragon dance leh=ladakhi=ladakhi dance=chhams ladakhi=hemis dance=gustor dance=drum dance ladakh=chabs-skyan tses=chartses=takshon=kompa tsum tsak=kompa sumtsak=kompa tsum-tsak=jabro nomadic=mentok stanmo=chams=raldi shon=ragras shon=raldi=kathok chenmo=kathak chenmo=chaam ladakh=tses,Kajri=kajari=kajari dance=kajri dance=kajali=jhoola=jhula=jhula dance=jhula nritya=dhobia=dhobiya=dhobia rag=dhobiya nritya=dhobiya dance=ahirwa=ahir dance=ahirwa nach=farwahi=farwahi=pharuahi=farwahi nritya=pai danda=pai danda=paidanda=deewari pai danda=karma up=naqqal up=naqal up=swang braj=mayur nritya=mayur dance=peacock dance mathura=mor nritya=mor dance=holi mayur=lathmar dance=khyal up=dadra=dadra dance=chaiti=thumri dance=thumri=ras braj=raas braj=raas leela braj=nautanki kanpuri=bhand up=jogini=domkach up=saira=saira dance=saira bundelkhand=diwari=diwari bundelkhand=deewari=diwari nritya=barodi=badhai bundelkhand,Badhai=badhai dance=badhai nritya=badhayi=rai=rai dance=rai bundelkhand=rai nritya=raai=baredi=baredi dance=baredi nritya=jawara=jawara dance=jawara nritya=jawaara=jawara bundelkhand=noradevi=nauradevi=naurata=naurta=naurata dance=tertali mp=teratali mp=lehangi=lahangi=lehangi dance=lehngi=lahangi sahariya=ahiri=ahiri dance=ahirai=aheer nritya=dada nritya=dhimrai=dhimaryai=dhimrai dance=kanra=kanada=kanda dance=gangaur dance=gangour dance=ganagor=ganagaur=kathi nimar=kathi=kathi dance=phefaria=phefariya=phefarya=mandlya=mandaliya=mandlya nach=ada khada=aada khada=ada khada nach=ada khada rajwadi=aada=khada nach=rajwadi dance=jhela=dandiya mp=bhagoria dance=bhagoria=bhagoriya dance=bhagoriya=bhil dance=bhili dance=bhil=dohiya=doha=garba bhil=grida=grida dance=gridha=garidha=grida mp=phulpati mp=phulpati dance=phoolpati=selalarki=selabhadoni=selabhadon=bhadam=bhadam dance=thapti=thapti dance=thapti korku=thaptee=gadli=gadli susun=gadali=korku dance=dhadhal korku=dhandhal=dhandhal korku=susun=chatkora=chatkora korku=thatya=thatya korku=thathya=khamb swang=khamma swang,Karma naach=karma dance=karma nritya=karma gondi=karma jharkhand=karma chhattisgarh=karma baiga=karam dance=karma nach=jhumki karma=karma jhumar,Pardhauni=pardhouni=pardhoni=pardhouni baiga=baiga dance=baiga pardhoni=baiga karma=phag baiga=phag dance baiga=reena=rina=reena saila=rina dance=reena dance=billma=bilma=bilma dance=dadaria=dadariya=dadaria dance=dadariya dance=sua=suwa=sua dance=suwa dance=suwa nacha=sua nacha=sua nach=suwa nritya=tota dance=parrot dance=kaksar=kaksaar=kaksar dance=kaksar bastar=muria dance=muria=ghotul dance=ghotul patta=mandri=mandri dance=mandri muria=hulki=hulki pata=hulki patta=hulki dance=hulki paata=har endanna=har endana=pus kolang=puskolang=pus kolang patta=chherta=chherta dance=kolang patta=enda=endanna=maria dance=dandami maria=bison horn maria dance=dandami=danda nach=danda nacha=danda nach chhattisgarh=dandari bastar=danda pata=nacha=nacha gammat=nacha chhattisgarh=nacha theatre=chandaini=chandaini gonda=chandeni=lorik chanda=lorikayan=bhatri nat=bhatra nat=bhatranat=bhatra naat=sarhul dance=sarhul nritya=sarhul=damkach=domkach chhattisgarh=gour maria=gaur singh=gaur madia=danda gour=damanch=gond dance=gondi dance=gondi=dhankul=pherki=manjhi dance=pandwani dance chhattisgarh=bharthari=bharthari charit=bhartrihari=rahas=rahas chhattisgarh=rehas,Paika jharkhand=paika nritya=paiki=paiki dance=paik nritya=paika nacha=firkal=phirkal=firkal dance=firkal bhumij=mardani jhumar=mardana jhumar=mardani jhumair=akhariya domkach=akhariya domkach=ghorha domkach=ghorha=jhumta=jhumta dance=fagua=phagua=phagua dance=fagua dance=faguwa=matha=matha jharkhand=angnai=angnai jharkhand=munda dance=mundari dance=mundari=mundari nritya=oraon dance=oraon=kurukh dance=ho dance=ho=mage dance=mage susun=mage=ba=ba susun=gena=gena susun=jadur=jadur dance=jomnama=japi=japi dance=lahasua=lahsua=lahasua dance=jarga=jarga dance=chitid=jatra oraon=sohrai dance=sohrai=dansai=dansai dance=dasai=dasain=dasae=dasai santhal=dasae santhal=lagre=lagre dance=lagren=lagre santhali=lagrhe=baha dance=baha=baha enej=dong=dong enej=dong santhal=golwari=gulwari=dahar=dahar enej=rinja=rinja enej=karam enej=langre=langre enej=jhika=jhika dance=jhika dashain=jhitka=danga jharkhand=hunta=hunta dance=barao=chaukara=chhau jharkhand=saraikela=seraikela=saraikela chhau=saraikella=kharsawan=manbhum chhau=manbhum=natua=natua dance=nachni=nachni dance=nachani=nachni purulia,Jhijhiya=jhijhia=jhijiya=jhijhiya dance=jhijhiya mithila=jhijhian=jhijian=sama chakeva=sama chakeva dance=samachakwa=sama chakwa dance=sama chakeba=kajri bihar=sohar=sohar khelwana=sohar dance=holi bihar=jogira=lounda naach=launda naach=launda nach=laundanach=launda=bidesia nach=bidesia theatre=jumari=jhumari bihar=jhumri=jhumari mithila=jhumari=chhath dance=paika bihar=gond naach=gaund nach=gor=bakho=bakho bakhain=bakho-bakhain=panwariya=pawariya=pamaria=pamariya=pawadiya=panwariya dance=magahi jhumar=ropni=ropnigeet=ropani geet=ropni geet=katni=katni dance=ghanto=natua bihar=kathaputli bihar=kirtaniya=kirtania=reshma chuharmal=bihula dance=salhesh=raja salhesh=kamla puja=kamla kamleshwari=domkach bihar=nirgun=birha=birha dance=bideshiya naach,Baul=baul dance=baul nritya=baul bengali=alkap=alkap theatre=aalkaap=domni=domni dance=domni malda=leto=leto dance=letto=gombhira=gambhira dance=gajan dance=gajan=charak dance=charak=brita=brita dance=vrita=brita bengali=dhali=dhali dance=dhaali=raibenshe=raibeshe=raibeshey=raibenshe dance=raybeshe=ray benshe=rayabese=kushan=kushan gaan=kushan jatra=kushan nritya=mundari bengal=rava=rabha dance=rava dance=rabha=rova=toto dance=mech dance=mecheni=mecheni khela=mecheni dance=mecha=santhali bengali=santal dance=tusu=tusu dance=tusu bengal=bhadu=bhadu dance=bhadu nritya=bhadu gaan=lathi khela=lathi=lathi dance=lathi nritya=lathikhela=laathi=chaibari nritya=chaibari=tea garden dance=jhumur assam=jhumur bengal=kathi bengali=kathi nritya=kathi nach=ranpa=ranpa dance=ronpa=ranapa=ranappa=ranapa dance=rana-pa=mukhosh=mukhosh nritya=mukha khel=mukha=mukha nach=gomira=gomira dance=gamira=gomira mask dance=mahishasura mardini chhau=kali nach=kalikapatari=kalika patari=kalipatari=ashtak=ashtak nritya=bonbibi=bonbibir pala=bonbibi pala=banabibi=manasa mangal=manashamangal=bishahara=bishahari=satya pir=tarja=tarja gaan=kabigan=kobigan=kabigaan=kavigan=hapu=hapu gaan=jari=jarigan=jari gaan=sari gaan=shari=marasia=marsiya=mahal=mahal dance=jele nritya=dhamail=dhamail=dhamail dance=dhamal sylheti=dhamail sylhet=dhamal bengali=thakur bari,Dhap odisha=dhap dance=dhap nacha=dhap sambalpuri=ghudka=ghudka dance=ghoomra odisha=ghoomra=ghumra=ghumra nacha=ghubukudu=ghubukudu dance=chaiti ghoda=chaitighoda=chaiti ghoda nacha=chaiti ghoda nata=chaiti ghora=ghoda nacha=bagha nacha=bagha nach=bagh naach=tiger dance odisha=tiger dance ganjam=baagh naach=bagh nach=danda nata=danda nacha odisha=danda jatra=danda=dandanata=danda nata odisha=chadheya dance=chadhaiya nritya=chadhaiya=chadheya=chadheiya=navarangpur dance=dalkhai dance=dalkhai nacha=rasarkeli=rasarkeli dance=rasarkeli bo=rasakeli=mayelajada=maelajada=mailajada=mayelajara=mael jada=gunji kuta=gunjikuta=gunjikuta dance=jamudali=jamudali dance=jamu dali=nachnia=nachnia dance=nachnia sambalpur=bajnia=bajnia dance=bajniya=samparda=sanchar=sanchar dance=sanchar odisha=kalanga=kalanga dance=kalanga sambalpuri=chhilolai=chutku chuta=chutkuchuta=chutki chuta=chutkuchuta dance=chhata=chatar=naunangi=dhangdamunda=dhemssa=dhemsha=dhemsa koraput=dhemsa odisha=dhimssa odisha=gadaba dance=gadaba=gadaba dhemsa=paraja dance=paraja=parja dance=kandha dance=kandha=khond dance=kondh dance=meriah=desia nata=desiya nata=desia nat=prahallada nataka=prahlad nataka=prahalad natak=prahallad natak=pala=pala dance=pala odisha=daskathia dance=daskathia=dasakathia=dasakathia dance=das kathia=ramalila odisha=bharata lila=bharatalila=bharat lila=radha prema lila=radha prema leela=rahasa=rahasa lila=rasa odisha=lankapodi=lanka podi=suanga=suanga odisha=mughal tamasa=mughal tamsa=mughal tamasha=kela keluni=kela keluni nacha=kela kelunis=kela-keluni=patua=patua jatra=patua yatra=patua dance=patua nacha=jhamu=jhamu jatra=jhamu nacha=medha nacha=medha=medha nach=medha dance=mask dance odisha=sahi jata=sahi jatra=sahi yatra=sahi yatra puri=naga dance puri=naga mela=nagaa mela=naga dance odisha=ganda baja dance=gandabaja=ganda baja=laudi khela=laudi khel=laudi khela odisha=lauri khela=lauda khela=laudi=lathi odisha=chhau mayurbhanj=savari=savara dance=savari odisha=saura dance=sabar dance=shabar=sabari=munari=munari odisha=karma odisha=chanchari odisha=changu dance=changu=changu nacha=changu nritya=changu nata=bhuyan dance=juang dance=juang=juang changu=juang nritya=juang bear dance=bhuiyan dance=bhatara=koya dance odisha=bison dance koya=ho dance odisha=mahari=mahari dance=mahari nritya=mahari odissi=nartaki=bandha=bandha nritya=bandha nrutya=bandha nrutya gotipua=sabda swarapata=sabda swara pata=shabda nritya=shabda swara pata=sabda nrutya=sabda nritya=shabdaswarapata=parva odisha=chaiti parva=chait parva,Bhortal nritya=bhortal=bhortaal nritya=bhortal dance=bortal nritya=bhor tal=deodhani=deodhani nritya=deodhani nritya=deodhani dance=deodhani assam=deodhoni=ojapali=ojapali nritya=oja pali=ojapali assam=oja-pali=ojapali dance=beula nach=behula nritya=beula nritya=jhumur nach=jhumur dance=jhumoir=jhumoir dance=chah jhumur=chah bagan dance=tea tribe dance=dhol cholom=dhol cholam=dol cholam=dhol cholom manipuri=pung=pung dance=drum dance manipur=kartal cholom=kartal cholam=cymbal dance=cymbal dance manipur=duff cholom=dhon cholom=khubak ishei=khubak eshei=khubak ishei manipuri=khubakeshei=nupi khubak ishei=nupa pala=nupa=nupa cholom=nupa pala cholom=nat sankirtana=nata sankirtana=nat sankirtan=natasankirtana=vasant raas=vasanta raas=vasanta ras=basanta raas=basanta rasa=basanta ras=kunja raas=kunja ras=kunj raas=kunja rasa=maha raas=maha ras=maharas=maharasa=maha rasa=nitya raas=nitya ras=nitya rasa=diba raas=diba ras=nat rash=nata raas=natana raas=natraas=goshtha raas=gostha rasa=gostha ras=gopa raas=goshtha lila=gopa ras=rakhal=rakhal nritya=rakhal raas=san senba=sansenba=sanjenba=sanjenba manipuri=ulukhal ras=udukhal=udukhal ras=thabal chongba=thabal chongbi=thabal chungba=thaabal chongba=tabal chongli=moonlight dance=tabal chongba=khamba thoibi=khamba thaibi=khamba thoibi dance=khamba thoibi jagoi=maibi=maibi jagoi=maibi dance=maibi manipuri=maibi laiching=leima jagoi=lairou jagoi=kanglei thokpa=hijan hirao=thougal jagoi=panthoibi jagoi=leishem jagoi=laichings=lai haroba=laiharaoba=lai-haraoba=huyen lallong=huyen langlon=thang-ta manipur=sarit sarak=sarit-sarak=cheibi gad-ga=thengou=thengkou=mao dance=mao naga dance=tangkhul dance=kabui dance=kabui naga dance=kabui=rongmei dance=kuki dance=kuki=lhou sha=lousha=kom dance=kom rem dance=likli=waikhong lam=shim lam=shim lam kabui=kit lam=hoi lam=phek lam=lam kabui=salangkai=suhtu kuki=suhtu dance=khulkut lam=lom dance=lamkut=jangcha lam=jangcha=jangcha dance=phit lam=phit=lhenlhei=lhenlhai=khongdrum=tangvai=raukhat,Cheraw kan=cheraw dance=cheraw mizo=bamboo dance mizo=khual lam=khuallam mizo=khullam=khulam=chheih lam=chheihlam=chheih=chheih dance=chheih lam mizo=chei lam=cheihlam=chheiraw=chailam=chai lam=chai=chai dance=chai mizo=chailam mizo=sarlamkai=sarlamkai dance=solakia=solakia dance=rallu lam=ralludance=rallu lam=rallulam=rallu=rallu dance=tlanglam=tlang lam=tlanglam mizo=tlanglam dance=chawnglaizawn=chawnglaizawn=chawnglaizawn dance=chawng lai zawn=chawnglaizawn pawi=par lam=parlam=par lam mizo=par lam dance=flower dance mizo=zangtalam=zangta lam=zang talam=zangtalam paite=sakeibaknei=sakei ai=sakei lu lam=ai lam=ailam=ai lam mizo=sawlakin=sawlakia=sawlakin mara=sawlakia dance=sawla kia=pakhupila=pakhupila mizo=khanatm=cherokan=buanthing=mizo dance=naga bamboo dance=nagaland bamboo dance=tetseo sisters=changai=changai dance=changki dance=changki=changsang=changlo=chang lo=chang lo dance=sua lua=sualua=sua lua chang=chang naga dance=modse=modse dance=modse ao=agurshikukula=agurshikukulu=agurshi kukula=agurshi=butterfly dance zeliang=aaluyattu=aluyattu=aluyattu konyak=aaluyattu konyak=konyak dance=sadal kekai=sadal kekai kuki=shankai=shankai dance=moyashai=moyashai dance=moyashai chang=kukui kucho=kuki kucho=shankai naga=temangnetin=temangnetin=temangnatin=temangnetin zeliang=fly dance naga=cricket dance=cock dance=cock dance naga=hetaleulee=hetaleulee zeliang=hetaleulee naga=khamba lim=khambalim=khamba lim naga=mayur dance naga=monyoasho=monyoasho phom=monyoasho phom=nruirolians=nsuirolians=nruirolians zeliang=nsuirolian=cock dance zeliang=gethinglim=gethinglim dance=gethinglim zeliang=recha=recha dance=seecha=seecha kuki=kuki kuiha=war dance=war dance naga=naga war dance=warrior dance naga=naga dance=naga=hornbill dance=zeliang dance=zeliang=zeliang naga=rangma=rengma dance=rengma=angami dance=ao dance=sumi dance=sema dance=lotha dance=phom dance=yimchunger dance=chakhesang dance=sangtam dance=khiamniungan dance=konyak war dance=lezole=akok-khi=akok khi=akok khi sangtam=akokkhi=akhu=akhu dance=noknyu lem=leshalaptu=leshalapta=leshalaptu garo,Hojagiri tripuri=hoja giri=hozagiri=hojagiri reang=hozagiri dance=goria=goria dance=garia=garia dance=garia tripuri=garia nritya=goriya=lebang boomani=lebang=lebang dance=lebang bumani=lebang boomani tripuri=lebang tripuri=mamita=mamita dance=mamita tripuri=mosak sulmani=masak sulmani=mosak surmani=mosak=mosak sulmani tripuri=sangrai=sangrai dance=sangrai mog=sangraing=sangraing dance=sangrai mog tripura=bizhu=bizhu dance=biju dance=bijhu=bijhu dance=biju=chakma dance=hai hak=hai-hak=haihak=hai hak halam=hai hak dance=hai-hak halam=jhum=jhum dance=jhum nritya=owa dance=wa=owa=pradip dance=cheraw lushai=par lam lushai=chokla dance=dailo=maimita=galamuchamo=galamucha=tangbiti=tripuri dance=tripuri,Shad nongkrem khasi=ka pemblang nongkrem=shad wait=shad beh sier=shad beh-sier=beh sier=shad mastieh=ka shad mastieh=mastieh=shad mastieh khasi=laho jaintia=laho dance=lahoo=laho pnar=plate dance=chad laho=chad sukra=chad pastieh=pastieh=chad pastih=ka chad pastieh=pastieh kaiksoo=chad rwa=ka chad rwa=chad behdienkhlam=behdienkhlam dance=beh dien khlam=rongbira=khasi dance=jaintia dance=garo dance=nongkrem khasi=derogata=doregata=dore gata=do re gata=doregata garo=doregata dance=chambil mesara=chambil mesaa=chambil moa=chambil mesa=pomelo dance=chambil moa garo=grika=grikka=grika garo=ajema roa=ajea=ajema=ajema roa garo=dani doka=ahouea=dokru sua=dokru sua garo=me mang misia=wangala dance garo=wangala garo=hundred drums dance=hajong dance=lewa tana=lewatana=rasa hajong=biate dance=baala=baala dance,Bagurumba bodo=bagrumba=bagroomba=bagurumba dance=bardwisikhla=bardwi sikhla=bardwisikhla dance=bardoi sikhla=bardoichikhla=daosri delai=daosri dela=mwsaglangnai=musaka glangnai=dahal thungri=thungri=dahal tungri=dahal thungri bodo=kherai dance=kherai=kherai nritya=khopri sibnai=khopri=khopri chipnai=gandaola=sikri sikla=sikri sikhla=jarapagla=ganaola=rongjali=rongjali bwisagu=bodo dance=bodo=karbi dance=karbi=hacha kekan=hacha-kekan=hacha kekan karbi=chong kedam=chomang kan=chomkan=chomangkan=chomkan karbi=chomang-kan=rit nong ching di=nimso kerung=nimso kerung karbi=pir thenang=pir thengan=dimasa dance=baidima=baidima dance=baidima dimasa=jaubani=jaupinbani=jau pin bani=renginbani=maijaibani=richibgainbani=daislelaibani=kamauthaikim bani=nana=mising dance=mishing dance=gumrag=gumrag soman=gumrag=gumraag=gumrag dance=gumrag paksong=lereli=lotta sohman=lotta=lotta soman=selloi=midang=midang soman=ejug tapung sohman=mibu=mibu dance=mibu dagnam=dagnam=dabur=tiwa dance=sagra misawa=sagra=sagra misawa=sogra misawa=godalboria=godalboria=langkhon=langkhon tiwa=langkhon fuja=barat tiwa=yangli=yangli tiwa=bihu dance assamese=husori=husari=huchori=husori bihu=mukoli bihu=jeng bihu=rati bihu=bohag bihu dance=rongali bihu dance=rongali=mukali bihu=laho assam=farkanti=farkanti rabha=hana ghora=hana ghora nritya=hamjar=hamjar dance=hamjar rabha=rabha hamjar=rabha dance assam=chathar=chathar rabha=chathar gita=kushan assam=bas nritya=bas puja=madan kam=madankam=madankam assam=goalpariya dance=goalpariya lokgeet=kaliya gopal=kaligopal=khel gopal=khelgopal=rakhal lila=rakhal leela=rakhalila=tabal chongli assam=canoe=canoe dance=nongkrem assam=natpuja=nat puja=nongkrem=bichhua=bichua=bichua dance=bichhua dance=maharas assam=bhaona=bhaona=bhaona assam=ankiya nat=ankia nat=ankiya naat=ankiya bhaona=sutradhari=sutradhar nritya=sutradhari nritya=chali=chali nritya=chali nach=jhumura=jhumura nritya=jhumura hobjanai=dasavatar nritya=dashavatar assam=gopi praveshar nach=krishna nritya=natuwa=natuwa nritya=natua sattriya=nadu bhangi=nadubhangi=nadu bhangi nritya=bar prabesh nritya=apsara nritya=barpeta sattriya=mridangam nritya=devadasi nritya=devadasi assam=nati nritya=nati nach=deva nati=moran bihu=deori dance=deori bihu=singpho dance=tai phake dance=khamti dance=tai ahom dance=chaklong,Aji lamu=ajilamu=aji lhamu=ajilhamu=aji lhamu monpa=aji lamu dance=aji lhamo=achi lhamo=ache lhamo=ajilamu dance=lion and peacock dance=lion peacock=lion dance=lion dance monpa=snow lion=snow lion dance=singhe garba=yak dance=yak dance monpa=yak=yak cham=yak chham=yak chaam sikkimese=yak chaam sikkim=barjo chham=bardo chham=bardo=bardo cham=barda chham=bardo chham sherdukpen=bardo chham dance=deer dance=joha chham=jick jhi=jiji=keng pa chham=thutotdam=thu totdam=skeleton dance=skeleton dance monpa=mask dance arunachal=pasi kongki=pasikongki=pasi kongki dance=pasi kongki adi=ponung adi=ponung dance=delong=delong dance=delong adi=yaksi=popir=popir dance=popir galo=popir arunachal=popir galo=rikham pada=rikhampada=rikhampada nyishi=rikham pada nyishi=rekham pada=buiya=buiya dance=buiya digaru mishmi=buiya mishmi=nuiya=nuiya dance=nuiya mishmi=igu=igu dance=igu dance mishmi=igu idu mishmi=mishmi dance=idu mishmi dance=ai a lu=chalo dance=chalo=chalo nocte=chalo loku dance=nocte dance=wancho dance=wancho=ozele=ozele wancho=ozele dance=hiirii khaniing=hiirii khaning=hirii khaniing=hiri khaning=hiri khaniing=hurkani=hurkani apatani=daminda=daminda dance=daminda apatani=dree dance=pakhu itu=pakhu-itu=pakhu ittu=roppi=roppi nyishi=roppi dance=ropi=lion peacock monpa=tapu dance=tapu=tapu war dance=tapu adi=kiirii=kan gada=khampti dance=kaa kong tou kai=ka kong tou kai=cockfight dance=kaa kong=peacock dance khampti=ka fifai=kaa kingnara kingnari=ka tokai=sadinuktso=khampi=khampi dance=poangkin=raaso=rasa arunachal=juju jaja=jujujaja=khaiva=khaiwa=chong=chong arunachal=lim=nuralim=nura lim=nyopin=nyishi dance=gekong galong=gekong-galong=tagin dance=si donyi hilo=takhen=takhen dance=bugun dance=gasyo syo=gasyo-syo=gasyo syo bugun=aka dance=nechido=wancho war dance=galo dance=adi dance=apatani dance=monpa dance=memba dance=memba=sherdukpen dance=broh jamu,Singhi cham=singhi chaam sikkim=singhi chham sikkim=singhi=lion dance sikkim=snow lion sikkim=kagyed=kagyed dance=kagyat=kagyat dance=kagyed chaam=pang lhabsol dance=pangtoed chaam=pangtoed=pang toed=pangtoed cham=enchey chaam=enchey cham=rumtek chaam=black hat dance=black hat=black hat dance sikkim=shanak=sikmari=sikkimaree=sikmari dance=yak chaam sikmari=sikkmari=chu faat=chu-faat=chu faat dance=chu fauat=chufaat=chu faat lepcha=chutkey=chutkey dance=chutkey naach=chutki=chutke=chutkay=churkey=chudke=chudkey=khukuri=khukuri dance=khukuri naach=khukuri nach=khukuri naach nepali=khukri dance=maruni naach=maruni nepali=maruni dance=tamang selo=tamang selo dance=tamang sello=tamangselo=tamang dance=selo=dhan naach=dhaan naach=dhan nach=dhan nach limbu=yalang=ya lang=yalakma=kelang=ke lang=chyabrung dance=chyabrung=chyabrung limbu=limbu dance=sakela=sakela dance=sakewa=sakela sili=sakenwa=sakela rai=sakkewa=kirati dance=rai dance sikkim=silli=chandi naach=chandi nach=chandi dance=dhimey nach=lakhey=lakhey dance=lakhe=lakhe naach=lakhay=lakhe nach=majipa lakhey=newar dance=newari=newari dance=jyapu=jyapu dance=jyapu nach=jyapu naach=mayur nritya nepali=manjushree=charya nritya=charya=charyapada dance=chacha pyakhan=kumari nach=dhami jhankri=dhami jhakri=jhankri=jhakri=jhankri dance=jhakri nach=jhankri naach=deuda=deuda dance=deuda nach=jhyaure=jhyaure dance=kaura=kaura dance=kauda=kaura magar=kauda nach=kauda naach=sorathi=sorathi dance=sorathi naach=sorathi nach=sorathi gurung=ghatu=ghantu=ghatu dance=ghantu dance=ghatu nach=ghatu gurung=ghamtu=rodi ghar=rodi=rodhi=gurung dance=magar dance=sherpa dance=syabru=shyabru=syabru dance=sherpa syabru=bhutia dance=lepcha dance=lepcha=lu khangthamo=lu-khangthamo=lukhangthamo=lu khang thamo=lu khangthamo bhutia=gha to kito=ghatokito=ghatokito lepcha=gha to kito lepcha=rechungma=rechungma dance=rechungma bhutia=rechungma sikkim=be yu mista=be-yu-mista=beyumista=be yu mista bhutia=tashi zaldha=tashi zaldha bhutia=tashi zaldha sikkim=tashi jaldha=tashi yangku=tashi yangku dance=enchey chham=zo mal lok=zo-mal-lok=zo mal-lok=zomallok=zo mal lok lepcha=tendong lo rum faat=tendong lho rum faat dance=tendong lho rum faat=kinchum chu bomsa=kinchum chu zey=dizao karmit=denzong gnenha=denzong nenha=denzong gnen ha=denzongcnenha=denzong neh na=denzong=mun haa lom=nung=nungey=talachi dance=guru chham=guru rinpoche dance=drag dmar cham=gutor cham=gutor=guthor chaam=losoong dance=losoong cham=losar dance=tibetan dance=tibetan opera=tibetan circle dance=gorshey=gorshey dance=gor shey=gorshe=gorshay=nangma=toeshey=toeshay=chabshey,Nicobari dance=nicobarese dance=nicobari=nicobarese=nicobarese folk dance=ossuary dance=ossuary=andamanese dance=onge dance=jarawa dance=great andamanese dance=garadi=garadi dance=garadi puducherry=garadi pondicherry=kaliattam pondicherry=vira dance daman=daman dance=mando daman=portuguese dance=verdigao=verdigao dance=vira daman=tur dance=tur=turthali=thali dance=tur thali=ghera=ghera dance=dhol dance silvassa=tarpa silvassa=bhavada=bhavada dance=bhawada=mask dance warli=bohada warli=gheria=gheria dance=gheriya dubla=halpati dance=dubla dance=kokna dance=kathodi dance,Seraikella,Gaudiya dance,Tandava lasya=lasya=lasya dance=ananda tandava=rudra tandava=shiva dance=nataraja dance=nataraja=nritta=nrithya=natya=natyam=desi dance=margam=alarippu=allaripu=jatiswaram=jathiswaram=shabdam=varnam=padam=padams=javali=javalis=tillana=thillana=ashtapadi dance=ashtapadi=geetopadesam=tarana dance=tarana=tatkar=tatkaar=chakkars=chakkardar=thumri kathak=gat bhav=gat nikas=gatbhav=mangalacharan=mangalacharana=batu=batu nritya=battu nritya=pallavi=abhinaya=abhinay=moksha=mokshya=cholkettu=cholkattu=tarangam dance=nattuvangam,Andhra natyam=andhranatyam=andhra naatyam=navajanardana parijatam=navajanardanam=navajanardhana parijatham,Bharatha arangetram=arangetram=salangai pooja=pandanallur=pandanallur style=vazhuvoor=vazhuvur=kalakshetra=kalakshetra style=thanjavur style=tanjore bharatanatyam=melattur=melattur style,Lucknow gharana=lucknow kathak=jaipur gharana=jaipur kathak=banaras gharana=benares gharana=raigarh gharana=raigarh kathak=benaras kathak=banaras kathak,Chaapia=chapiya=cheindu=cherthala=chinnu=kalaivani=kummiyattam=kummi kottu=kummi pattu=mulaipari=mulaipari dance=mulapari=mulaippari kummi=kollati kali=kollatikali=kollattikali=tappatikali=tappatikkali=thappatikkali=kaikottikkali=kaikottukali=kai kotti kali=kaikottikali kerala=pinnal thiruvathira`
},
{
  id: 'epics', ask: 'Name a character from the Ramayana or Mahabharata', drop: ['lord', 'sri', 'shri', 'king', 'maharishi', 'queen', 'devi'],
  vague: ['god', 'sage', 'rishi', 'vanara', 'rakshasa', 'pandava', 'pandavas', 'kaurava', 'kauravas'],
  reject: 'akbar,buddha,thor,samson,moses,samantha,draco,gandhi,shah rukh khan,ashoka,amar,adam,abraham,jesus,mary,muhammad,shivaji,chanakya,birbal,tenali rama,mirabai,kabir,tulsidas'.split(','),
  mix: { groups: {}, rules: [], fillers: 'prince,princess,emperor,maharaja,maharani,raja,rani,mata,maa,ma,guru,acharya,muni,rishi,sage,swami,bhagwan,god,goddess,maharathi,dev,ji,from,mahabharata,mahabharat,ramayana,ramayan,the,demon,rakshasa,vanara,asura,pandava,kaurava,putra,kumar' },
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
5|Ashwini Kumaras|ashwins,ashvins,ashwini kumar|Twin gods, fathers of the twins
3*|Parvati devi=gauri=durga=shakti,Kali=mahakali=kalaratri,Saraswati=sarasvati,Kamadhenu=nandini=surabhi=sushila cow,Chandra=soma=chandradev=moon god
4*|Anjana=anjani=anjana devi,Kesari=kesri,Kartikeya=skanda=murugan=kartik=subrahmanya,Nandi=nandikeshwara,Ashwapati=ashvapati,Balarama revati=revati,Nanda=nand baba=nand,Yashoda=yasoda=jashoda,Sharada,Ravana's sons=trishira=trishiras,Shesha=sheshnag=shesh nag=ananta=adishesha,Vasuki=vasuki nag,Airavata=airavat,Uchchaihshravas=uchchaishravas=ucchaishravas,Shiva's bull,Arjuna's chariot flag=chetak,Kaliya=kaliya nag=kaaliya,Putana=pootna=pootana,Bhargava=bhrigu=bhrigu rishi,Atri=atri rishi=atri muni,Anasuya=anusuya=ansuya=anasuya devi,Arundhati,Lopamudra,Markandeya=markandey,Dadhichi=dadhichi rishi=dadhyanch,Brihaspati=brihaspathi=guru brihaspati,Shukracharya=shukra=sukracharya,Kashyapa=kashyap=kashyap rishi,Aditi,Diti,Prahlada=prahlad=prahalad,Hiranyakashipu=hiranyakashyap=hiranyakashyapu,Bali maharaja=mahabali=bali chakravarti,Vamana=vaman=trivikrama,Narasimha=narsimha=narsingh,Varaha,Matsya,Kurma,Kalki,Bhagiratha=bhagirath=bhageerath,Sagara=sagar=sagar raja,Harishchandra=harishchandra raja=raja harishchandra,Trishanku,Menaka,Urvashi=urvasi,Rambha,Tilottama,Ghritachi=ghrtaci,Mohini,Pururavas=pururava=pururavas king,Ikshvaku=ikshwaku,Raghu,Aja,Dilipa=dileepa=dilip,Ambarisha=ambarish,Mandhata=mandhatri,Kuru king=kuru,Bharata son of Shakuntala=sarvadamana=sarvadaman,Ila,Nahusha=nahush,Yadu
5*|Mandavi=mandvi,Shrutakirti=shrutakeerti=srutakirti=shrutkirti,Sunayana=sunaina=sunayna,Kushadhwaja=kushadhvaja=kushdhwaj,Ashvapati of Kekaya=yudhajit,Shatananda=satananda=shatanand,Jabali=javali rishi=jabali rishi,Vamadeva=vamdev,Matanga=matang=matanga rishi=matanga muni,Sutikshna=sutikshna muni=suteekshna,Sharabhanga=sharabhang,Ravana's grandmother=sukesha=sukesh,Suketu=suketu yaksha,Sunda=sund,Mali=maali rakshasa,Pulastya=pulastya rishi=pulatsya,Pushpotkata=raka=vaka=puspotkata,Dhanyamalini=dhanyamala,Vidyutjihva=vidyutjihwa,Kumbha=kumbh son of kumbhakarna,Nikumbha=nikumbh,Akampana=akampan,Dhumraksha=dhoomraksha=dhumraksh,Vajradamshtra=vajradanta=vajradamstra=vajradanshtra,Narantaka=narantak,Devantaka=devantak,Mahodara=mahodar,Mahaparshva=mahaparshwa,Virupaksha=viroopaksha,Makaraksha=makaraksh,Jambumali=jambumalin,Supta=suptaghna,Kalanemi=kaalnemi=kalnemi,Shuka=suka=sharana=sarana,Shardula=shardul,Avindhya,Sarama=sarma,Kala=anala=vibhishana's daughter,Kumbhini=kumbhinasi=kumbhinashi,Lavanasura=lavana=lavanasur=lavan,Madhu=madhu rakshasa=madhu daitya,Kaitabha=kaitabh,Mayavi=mayawi,Dundubhi=dundhubi=dundubhi asura,Hema=hema apsara,Swayamprabha=svayamprabha=swayam prabha,Gavaksha=gavaksh,Gavaya,Gandhamadana=gandhamadan,Sharabha=sharabh vanara,Dwivida=dvivida=dwivid,Mainda=maindha=mainda vanara,Panasa,Vinata vanara,Dadhimukha=dadhimukh,Rambha vanara,Tarana,Kesari vanara,Riksharaja=riksha raja=riksharajas,Mainaka=mainak=mainak parvat,Samudra=varuna sagara=sagara dev,Matali=mathali=maatali,Suvarnamatsya=suvannamaccha=suvarnamachha,Kakasura=jayanta=jayant,Dhobi=washerman=dhobi of ayodhya,Shambuka=shambuk=shambhuka,Chandraketu=chandraketu lakshmana son=angada son of lakshmana=taksha=pushkala=pushkal=subahu son of shatrughna=shatrughati=shatrughaati,Chandrabhaga,Kabandha danu,Nirvani,Vajrabahu,Sahasramukha Ravana=sahasramukharavana=sahasra ravana=shatamukha ravana,Nemi=nimi=videha,Siradhwaja=siradhwaja janaka=seeradhwaja,Vedavati=vedvati,Nalakubara=nalakuber=nalakuvara=nalakubera,Manigriva=manigreeva,Punjikasthala=punjikasthali,Shravana's parents=shantanu muni=gyanvanti,Anaranya,Arjuna Kartavirya=kartavirya arjuna=sahasrabahu=sahastrarjun=kartavirya=sahasrarjuna,Renuka,Jamadagni=jamdagni,Rishyashringa's father=vibhandaka=vibhandak,Romapada=lomapada,Shabala=sabala,Vishwarupa=vishvarupa,Vritra=vritrasura=vritasura,Raktabija=raktabeej,Tarakasura=tarakasur=taraka,Shumbha=nishumbha=shumbh=nishumbh,Mahishasura=mahishasur,Rahu,Ketu,Shani=shanidev=shani dev=saturn,Mangala=mangal dev,Budha=budh dev,Kamadeva=kamdev=kama,Rati=ratidevi,Yami=yamuna=yamunaji,Chitragupta=chitragupt,Vishwakarma=vishvakarma=vishwakarma dev,Tvashta=tvashtar=twashta,Maruts=marut=maruts gods,Rudra=rudradev=rudras,Vasus=ashtavasu=ashta vasu=vasu=dyaus=prabhasa=prabhasa vasu,Aruna=arun,Usha=ushas,Aniruddha=anirudh=aniruddh,Banasura=banasur=bana=baanasura,Vajra=vajranabha,Rukmi=rukmin=rukmi vidarbha,Bhishmaka=bhishmak,Jambavati=jambavanti=jamvanti,Kalindi=kalindi krishna,Mitravinda=mitravrinda,Nagnajiti=satya nagnajiti,Bhadra=bhadraa,Lakshmana wife of Krishna=lakshmanaa=lakshana,Charudeshna,Gada,Pradyumna's wife=mayavati=mayadevi,Shambara=shambarasura,Satrajit=satrajita,Prasena=prasenajit,Akrura=akroor=akrur,Uddhava=uddhav=udhav,Kritavarman,Hridika,Shini,Shurasena=shoorsen=shursena=surasena,Vrishni,Andhaka=andhak,Ugrasena=ugrasen,Devaka=devak,Kalayavana=kalyavan=kaal yavan=kalayavan,Muchukunda=muchkund=muchukund,Narakasura=narakasur=naraka=bhaumasura,Paundraka=poundraka=paundrak vasudeva,Dantavakra=dantavakra karusha=dantavaktra,Shalva=salva=shalwa,Hamsa=dimbhaka=hansa=dimbaka,Ekanamsha=yogamaya=vindhyavasini,Bhurishravas=bhurishrava=bhoorishrava=bhurisravas,Somadatta=somdatta,Bahlika=bahlik=balhika=vahlika,Shala=shal=shala bahlika,Pratipa=pratip=prateep,Devapi,Chitrangada king=chitrangad=chitrangada son of shantanu,Vichitra veerya,Kripi=kripi drona wife,Sharadvan=sharadwan=shardvan,Kanika=kanika minister=kanik,Purochana=purochan,Vaka=bakasura=bakasur=baka=bakasura rakshasa,Hidimba rakshasa=hidimb=hidimbasura=hidimba demon,Kirmira=kirmir,Alambusha=alambush=alambhusha,Alayudha=alayudh,Jatasura=jatasur,Ulupi's father=kauravya=kouravya,Ashwasena=ashvasena=ashvasen naga,Karkotaka=karkotak=karkota,Dhananjaya naga,Astika=aastika=astik=aastik,Jaratkaru=jaratkaru mansa=manasa=mansa devi,Vaishampayana=vaishampayan=vaisampayana,Ugrashrava=ugrashravas=sauti=souti=ugrasrava sauti,Lomaharshana=romaharshana=lomharshan,Shaunaka=shounaka=shaunak,Jaimini=jaimini rishi,Paila,Sumantu,Shuka muni=shukadeva=shukdev=sukadeva=sukdev,Parashara=parashar=parasar rishi,Dhaumya=dhaumya rishi=dhoumya,Lomasha=lomasa=lomash,Vrihadashva=brihadashva=brihadaswa,Maitreya=maitreya rishi=maitreya muni,Uddalaka=uddalaka aruni=uddalak=aruni,Upamanyu,Shvetaketu=shwetaketu=svetaketu,Ashtavakra=ashtavakra rishi,Kahoda=kahola,Vandin=bandin=bandi scholar,Galava=galav,Madhavi yayati,Shibi=sibi=shivi=shibi rana=king shibi=sibi chakravarti,Rantideva=rantidev,Samvarana=samvaran,Tapati=tapti,Duhshanta=dushmanta,Kanva=kanva rishi=kanv,Puranjaya,Kalmashapada=kalmashpada,Shakti Maharishi=shakti muni,Uparichara Vasu=uparichara=vasu uparichara,Adrika=adrika apsara,Dasharaja=dasharaj=dasraj=satyavati's father,Matsyagandha=yojanagandha,Kuntibhoja=kuntibhoj=kunti bhoja,Subala=subal=subala gandhara,Vrishaka=achala=vrishak achal,Uluka=ulook=uluk,Shalya's sister,Rukmaratha=rukmangada=rukmanagada=rukmanaratha=madranjaya,Shankha=shankh son of virata,Shveta=shweta=shvet=sweta virata,Sudeshna=sudeshna queen,Upakichaka=upakichakas=upkichak,Sairandhri=sairandhri draupadi=malini,Brihannala=brihannada=brihannala arjuna,Kanka=kanka yudhishthira=kank,Ballava=vallabha=ballabh=ballava bhima,Granthika=damagranthi=granthik=tantripala=tantipala=aristanemi,Satyajit=satyajeet=satyajit panchala,Yudhamanyu,Uttamaujas=uttamauja=uttamouja,Dhrishtaketu=drishtaketu=dhristaketu,Chekitana=chekitan,Kashiraja=kashiraj=king of kashi=kashya=kashi naresh,Purujit=purujit kunti,Shaibya=shaivya=shaivya king=shaibya,Sahadeva of Magadha=sahadeva magadha,Brihadratha=brihadrath=brihdrath,Jara=jara rakshasi=jara hunter=jara vyadha,Kshemadhurti=kshemadhurti,Sudakshina=sudakshin,Shrutayudha=shrutayudh=srutayudha,Shrutayu=shrutayus=achyutayu,Vinda=vind=vinda avanti,Anuvinda=anuvind,Nila of Mahishmati=neela mahishmati=nila king,Brihadbala=brihadbal=brihadbala kosala,Vrihatkshatra=brihatkshatra=brihadkshatra=vrihadkshatra=vriddhakshatra=vridhakshatra,Trigarta Susharma=susharma=susharman=trigarta raja,Satyaratha=satyavarma=satyakarma=samsaptakas=samsaptaka,Suratha=surath,Bhanumati=bhanumathi=bhanumati duryodhana wife,Lakshmana Kumara=laxman kumar=lakshman kumara=laxman kumara=lakshmana son of duryodhana,Lakshmanaa duryodhana daughter,Kalapushpi,Prativindhya=prativindya=prathivindhya,Sutasoma=sutsoma=sutasom,Shrutakarma=shrutakarman=srutakarma=shrutkarma,Shatanika=satanika=shatanik=shataneeka,Shrutasena=srutasena=shrutsena,Upapandavas=upapandava,Yaudheya=yodheya=yaudheya son,Devika=devika yudhishthira wife,Balandhara=valandhara=balandhara bhima wife,Sarvaga=savarga=sarvaga bhima son,Karenumati=karenumati nakula=karenuvati,Niramitra=niramitra son of nakula,Vijaya=vijaya madra=vijaya sahadeva wife,Suhotra=suhotra sahadeva,Maurvi=ahilawati=ahilavati=kamkantka=ahilyawati,Anjanaparva=anjanaparvan=anjanparva=anjanparvan,Meghavarna=meghvarna,Vrishaketu=vrishketu=vrishaketu karna=vrisaketu,Sushena karna=susena,Satyasena=satyasen,Chitrasena karna,Banasena=bansen=vanasena,Dvipata=dwipata=shatrunjaya=satrunjaya=sudama karna=prasena karna,Supriya=supriya karna=supriya karna wife,Padmavati karna=uruvi=vrushali devi,Shona=shona karna brother=sangramjit,Durmukha=durmukh,Dussaha=duhsaha=dusaha,Durmarshana=durmarshan,Vivimsati=vivinsati=vivimshati,Chitra=upachitra=chitraksha=charuchitra,Durvimochana=durvimochan=ayobahu=mahabahu,Kundadhara=kundabhedi=kundhadhara,Sukundala=kundashi=kundaja,Nandaka=upanandaka=upananda=nandak,Jalasandha=jalasandh=jalagandha,Senapati=senani=ugrasravas=ugrashravas kaurava,Vikata=vikat=vikata kaurava,Durdharsha=duradhara=durdhara=dushpradharsha=dushpradharshana,Dridhavarma=dridhavarman=dridharatha=dridhakshatra=dridhasandha=dridhahasta=drdhavarma,Somakirti=somakeerti=anudara=anadara,Aparajita=aparajit=panditaka=vishalaksha=visalaksha,Adityaketu=bahvashi=nagadatta=ugrashayi,Kavachi=kavachin=nishangi=nishangin=pashi=dandadhara=dandadhar=danda,Virabahu=veerabahu=viravahu=alolupa=abhaya=anadhrushya=raudrakarma,Virajas=viraja=viraj=pramatha=pramathi=vyudhoru=dirghabahu=dirgharoma=dirghalochana,Chitrabana=chitravarma=chitrabahu=suvarma=urnanabha=padmanabha=sulochana kaurava=satvan=satwa=sama kaurava=saha=vinda kaurava=bhimavega=bhimabala=bhimavala=valaki=balavardhana=ugrayudha=suhasta=vatavega=suvarcha=suvarchas=bhimaratha=ugra kaurava=dhanurdhara=subahu kaurava=sushena kaurava=kundodara=mahodara kaurava=chitrayudha=chitranga=chitrakundala=durmada=durvigaha=vivitsu=vikatanana=aparajita kaurava=satyasandha=sadas=suvak=amapramathi=kanakadhwaja=kanchanadhvaja=kundadhara kaurava=dushkarna=dushkarana=dushparajaya=duhshala=dussalan,Sugadha=sughada=sughada maid=vaishya mother of yuyutsu,Parishrami=parishrami maid=vidura's mother,Sulabha=sulabha vidura wife=parshavi,Ghatotkacha's grandson,Jarita=mandapala=sarngaka=jaritari,Shvetaki=swetaki=shvetaki king,Agni's wife=swaha=svaha,Khandava,Chitraratha=chitrarath=angaraparna,Kumbhinasi gandharva,Tumburu=tumbru=tumburu gandharva,Vishvavasu=vishwavasu=visvavasu,Manibhadra=manibhadra yaksha,Yaksha=yaksha prashna=yaksha of the lake,Hayagriva=hayagreeva,Sunda and Upasunda=upasunda=sunda upasunda=sund upsund,Nivatakavacha=nivatakavachas=nivata kavacha,Kalakeya=kalakeyas=kaalkeya=kalkeya=kalakanjas,Paulomi=puloma=pauloma,Ruru=ruru rishi,Pramadvara=pramadwara=priyamvada,Pramati=chyavana=chyavan=chyawan rishi,Sukanya=sukanya chyavana,Sharyati=saryati,Vapushtama=vapusthama=vapushtama janamejaya wife,Ashwamedhadatta=satanika janamejaya,Uttanka=uttanga=utanka=uttang rishi,Dhundhu=dhundhumara=kuvalashva=kuvalayashva,Shamika=shamik=shamika rishi,Shringi=shringin=sringin=shringi rishi=sringi,Kashyapa brahmin=kashyapa vaidya,Pandava's dog=dog=dog of yudhishthira=dharma dog,Mongoose=golden mongoose=neula,Jaya=vijay=jaya vijaya,Dharmavyadha=dharma vyadha=vyadha=kaushika=kausika,Mandavya=ani mandavya=animandavya=mandavya rishi,Nachiketa=nachiketas=nachiket,Sauti ugrashrava,Mudgala=mudgal=mudgala rishi,Vibhandaka's son,Agnivesha=agnivesh=agnivesya,Bharadvaja drona father,Prishata=prishat=prishati=kokila devi drupada wife,Yaja=upayaja=yaja upayaja,Shikhandini=shikhandini=sthunakarna=sthuna yaksha,Hiranyavarna=hiranyavarman=dasarna king,Kshatradeva=kshatradharman=kshatravarman=kshatranjaya=kshatradharma,Vriharika,Viduratha=vidurath,Suparna=suparnaka,Sumukha=sumukh,Aryaka=aryak=aryaka naga,Gunakeshi=gunakesi=gunkeshi,Iravati=iravati uttar=iravati wife of parikshit=madravati,Vaidarbhi=indrasena=indrasen=indrasena nala,Rituparna=rituparn=rtuparna,Pushkara=pushkar=pushkara nala brother,Kali demon=kali purusha=kalipurusha=kali yuga demon,Dvapara=dwapara=dvapar,Sudeva=sudev brahmin,Bahuka=bahuka nala=bahuk,Dyumatsena=dyumatsen,Malavi,Bhima of Vidarbha=damana=dama=danta,Ruchi,Devasharma=devasharman=vipula=vipul,Bhangashvana=bhangaswana,Gritsamada=gritsamad=vitahavya,Pratardana=pratardan=divodasa=divodas=haryashva=haryashwa=ushinara=ushinar=vasumanas=vasumana=ashtaka,Kaca=kach devayani,Vrishaparva=vrishaparvan=vrisaparva=vrishparva,Anu=druhyu=turvasu=turvashu=druhyu yayati son=anudruhyu,Puru yayati,Gandiva=gandeeva=gandiv`
}
  ]
};
