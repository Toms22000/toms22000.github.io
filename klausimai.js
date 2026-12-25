/* Gelmės klausimai.
   Atsakymai surašyti nuo dažniausio iki rečiausio: penkios grupės, atskirtos "|".
   Atsakymai grupėje atskirti kableliais, kiti priimami variantai – ženklu "=".
   Grupės: 1 Plankton (10 m), 2 Schooler (30 m), 3 Rare (55 m), 4 Deep cut (80 m), 5 One in a krillion (100 m). */

const EUROPA = `Lietuva,Latvija,Estija,Lenkija,Vokietija,Prancūzija,Italija,Ispanija
|Jungtinė Karalystė=Didžioji Britanija=JK=Anglija,Švedija,Norvegija,Suomija,Danija,Ukraina,Graikija,Portugalija,Rusija,Nyderlandai=Olandija
|Belgija,Austrija,Šveicarija,Čekija,Slovakija,Vengrija,Rumunija,Bulgarija,Kroatija,Airija,Baltarusija=Gudija,Serbija,Islandija,Turkija
|Slovėnija,Albanija,Juodkalnija,Moldova,Malta,Bosnija ir Hercegovina=Bosnija,Šiaurės Makedonija=Makedonija,Liuksemburgas,Kosovas,Kipras
|Andora,Monakas,San Marinas,Lichtenšteinas,Vatikanas`;

const AZIJA = `Kinija,Japonija,Indija,Turkija,Tailandas
|Pietų Korėja,Šiaurės Korėja,Vietnamas,Izraelis,Iranas,Irakas,Indonezija,Kazachstanas,Jungtiniai Arabų Emyratai=JAE=Emyratai
|Filipinai,Malaizija,Singapūras,Pakistanas,Afganistanas,Sirija,Saudo Arabija,Gruzija=Sakartvelas,Armėnija,Azerbaidžanas,Mongolija,Kataras,Nepalas
|Uzbekistanas,Kambodža,Libanas,Jordanija,Šri Lanka,Bangladešas,Mianmaras=Birma,Laosas,Kuveitas,Jemenas,Kipras,Maldyvai,Palestina,Taivanas
|Omanas,Bahreinas,Butanas,Brunėjus,Rytų Timoras,Tadžikistanas=Tadžikija,Turkmėnistanas=Turkmėnija,Kirgizija=Kirgizstanas`;

const AFRIKA = `Egiptas,Pietų Afrika=Pietų Afrikos Respublika=PAR,Marokas,Nigerija,Kenija
|Tunisas,Alžyras,Madagaskaras,Etiopija,Tanzanija,Libija,Somalis=Somalija
|Gana,Senegalas,Kamerūnas,Uganda,Sudanas,Kongo Demokratinė Respublika=KDR,Kongas=Kongo Respublika,Zimbabvė,Angola,Namibija,Zambija,Ruanda,Malis,Čadas,Nigeris
|Botsvana,Mozambikas,Dramblio Kaulo Krantas,Mauricijus,Mauritanija,Liberija,Siera Leonė,Gvinėja,Burundis,Malavis,Togas,Beninas,Gabonas,Seišeliai,Pietų Sudanas,Eritrėja,Centrinės Afrikos Respublika=CAR
|Burkina Fasas,Džibutis,Lesotas,Svazilandas=Esvatinis,Gambija,Bisau Gvinėja=Gvinėja Bisau,Pusiaujo Gvinėja,Komorai=Komorų salos,San Tomė ir Prinsipė,Žaliasis Kyšulys=Kabo Verdė`;

const AMERIKA = `JAV=Jungtinės Amerikos Valstijos=Amerika,Kanada,Meksika,Brazilija,Argentina
|Kuba,Čilė,Peru,Kolumbija,Venesuela,Jamaika
|Urugvajus,Paragvajus,Bolivija,Ekvadoras,Panama,Kosta Rika,Dominikos Respublika=Dominikana,Haitis
|Gvatemala,Hondūras,Nikaragva,Salvadoras,Bahamos=Bahamų salos,Barbadosas,Belizas,Gajana,Surinamas,Trinidadas ir Tobagas
|Dominika,Grenada,Sent Lusija,Sent Vinsentas ir Grenadinai,Sent Kitsas ir Nevis,Antigva ir Barbuda`;

const OKEANIJA = `Australija|Naujoji Zelandija|Fidžis,Papua Naujoji Gvinėja|Samoa,Tonga,Vanuatu,Saliamono Salos|Nauru,Tuvalu,Kiribatis,Palau,Maršalo Salos,Mikronezija`;

const MIESTAI = `Vilnius,Kaunas,Klaipėda,Šiauliai,Panevėžys,Palanga
|Alytus,Marijampolė,Mažeikiai,Utena,Druskininkai,Trakai,Jonava,Kėdainiai,Telšiai,Tauragė,Birštonas,Neringa=Nida
|Ukmergė,Visaginas,Plungė,Kretinga,Šilutė,Radviliškis,Elektrėnai,Anykščiai,Biržai,Rokiškis,Molėtai,Ignalina,Zarasai,Gargždai,Garliava,Jurbarkas,Raseiniai,Prienai,Varėna
|Kelmė,Kaišiadorys,Kupiškis,Kuršėnai,Lazdijai,Lentvaris,Pakruojis,Pasvalys,Joniškis,Skuodas,Šakiai,Šalčininkai,Šilalė,Širvintos,Švenčionys,Vilkaviškis,Vievis,Grigiškės,Akmenė,Naujoji Akmenė,Kalvarija,Kazlų Rūda,Nemenčinė,Pabradė,Pagėgiai,Rietavas,Kybartai
|Ariogala,Baltoji Vokė,Daugai,Dukštas,Dusetos,Eišiškės,Ežerėlis,Gelgaudiškis,Jieznas,Joniškėlis,Kavarskas,Kudirkos Naumiestis,Linkuva,Obeliai,Pandėlys,Panemunė,Priekulė,Ramygala,Rūdiškės,Salantai,Seda,Simnas,Skaudvilė,Smalininkai,Subačius,Šeduva,Švenčionėliai,Tytuvėnai,Troškūnai,Užventis,Vabalninkas,Varniai,Veisiejai,Venta,Viekšniai,Vilkija,Virbalis,Žagarė,Žiežmariai`;

const SALYS = [EUROPA, AZIJA, AFRIKA, AMERIKA, OKEANIJA];
const beAlias = s => s.trim().split('=')[0];
const raide = r => a => beAlias(a).startsWith(r);

/* g – klausimų šeima: viename nėrime iš šeimos būna tik vienas klausimas.
   f – filtras, paliekantis tik tinkamus atsakymus.
   p – užtenka pavardės (tikrinamas ir paskutinis įvestas žodis). */
const KLAUSIMAI = [
  { id: 'miestai', g: 'miestai', q: 'Lietuvos miestas', d: MIESTAI },
  { id: 'miestai-p', g: 'miestai', q: 'Lietuvos miestas iš P raidės', d: MIESTAI, f: raide('P') },
  { id: 'miestai-k', g: 'miestai', q: 'Lietuvos miestas iš K raidės', d: MIESTAI, f: raide('K') },
  { id: 'miestai-s', g: 'miestai', q: 'Lietuvos miestas iš Š raidės', d: MIESTAI, f: raide('Š') },
  { id: 'miestai-v', g: 'miestai', q: 'Lietuvos miestas iš V raidės', d: MIESTAI, f: raide('V') },

  { id: 'europa', g: 'zemynai', q: 'Europos šalis', d: EUROPA },
  { id: 'azija', g: 'zemynai', q: 'Azijos šalis', d: AZIJA },
  { id: 'afrika', g: 'zemynai', q: 'Afrikos šalis', d: AFRIKA },
  { id: 'amerika', g: 'zemynai', q: 'Šiaurės arba Pietų Amerikos šalis', d: AMERIKA },
  { id: 'okeanija', g: 'zemynai', q: 'Australijos ir Okeanijos šalis', d: OKEANIJA },

  { id: 'salys-m', g: 'raides', q: 'Pasaulio šalis iš M raidės', d: SALYS, f: raide('M') },
  { id: 'salys-b', g: 'raides', q: 'Pasaulio šalis iš B raidės', d: SALYS, f: raide('B') },
  { id: 'salys-s', g: 'raides', q: 'Pasaulio šalis iš S raidės', d: SALYS, f: raide('S') },
  { id: 'salys-k', g: 'raides', q: 'Pasaulio šalis iš K raidės', d: SALYS, f: raide('K') },
  { id: 'ne-ija', g: 'raides', q: 'Europos šalis, kurios pavadinimas nesibaigia „-ija“', d: EUROPA, f: a => !beAlias(a).endsWith('ija') },

  { id: 'es', g: 'sajungos', q: 'Europos Sąjungos valstybė narė', d: `Lietuva,Latvija,Estija,Lenkija,Vokietija,Prancūzija|Italija,Ispanija,Švedija,Suomija,Danija,Graikija|Portugalija,Nyderlandai,Belgija,Austrija,Čekija,Airija|Slovakija,Vengrija,Rumunija,Bulgarija,Kroatija|Slovėnija,Malta,Kipras,Liuksemburgas` },
  { id: 'be-juros', g: 'sajungos', q: 'Šalis, neturinti išėjimo į vandenyną ar atvirą jūrą', d: `Šveicarija,Austrija,Čekija,Baltarusija
|Slovakija,Vengrija,Serbija,Mongolija,Kazachstanas,Liuksemburgas,Vatikanas
|Moldova,Nepalas,Afganistanas,Šiaurės Makedonija,Andora,Lichtenšteinas,San Marinas,Kosovas,Etiopija,Armėnija,Bolivija
|Azerbaidžanas,Paragvajus,Uganda,Ruanda,Čadas,Nigeris,Malis,Zimbabvė,Zambija,Uzbekistanas,Laosas,Butanas
|Botsvana,Burundis,Malavis,Pietų Sudanas,Centrinės Afrikos Respublika,Burkina Fasas,Lesotas,Svazilandas,Tadžikistanas,Turkmėnistanas,Kirgizija` },
  { id: 'vidurzemis', g: 'sajungos', q: 'Šalis, turinti Viduržemio jūros pakrantę', d: `Italija,Ispanija,Graikija,Turkija|Prancūzija,Egiptas,Kroatija,Kipras|Malta,Tunisas,Izraelis,Marokas|Albanija,Juodkalnija,Alžyras,Libija,Monakas|Slovėnija,Bosnija ir Hercegovina,Sirija,Libanas,Palestina` },

  { id: 'sostines', g: 'miestai2', q: 'Europos šalies sostinė', d: `Vilnius,Ryga,Talinas,Varšuva,Berlynas,Paryžius,Londonas,Roma,Madridas
|Stokholmas,Oslas,Helsinkis,Kopenhaga,Kyjivas=Kijevas,Atėnai,Lisabona,Maskva,Viena,Praha
|Briuselis,Amsterdamas,Bernas,Budapeštas,Bukareštas,Sofija,Zagrebas,Dublinas,Minskas,Belgradas,Bratislava,Reikjavikas
|Liubliana,Tirana,Podgorica,Kišiniovas,Valeta,Sarajevas,Skopjė,Liuksemburgas,Nikosija,Priština
|Andora la Velja=Andora,Monakas,San Marinas,Vaducas,Vatikanas` },
  { id: 'olimpiada', g: 'miestai2', q: 'Miestas, rengęs vasaros olimpines žaidynes', d: `Paryžius,Londonas,Tokijas,Pekinas,Atėnai|Rio de Žaneiras=Rio,Barselona,Maskva,Sidnėjus|Berlynas,Los Andželas,Atlanta,Seulas,Miunchenas,Roma|Monrealis,Meksikas=Mechikas,Helsinkis,Stokholmas,Amsterdamas|Melburnas,Antverpenas,Sent Luisas` },
  { id: 'valstijos', g: 'valstijos', q: 'JAV valstija', d: `Kalifornija,Teksasas,Florida,Aliaska,Niujorkas
|Havajai,Nevada,Arizona,Vašingtonas,Koloradas,Alabama
|Ilinojus,Mičiganas,Džordžija,Ohajas,Juta,Montana,Oregonas,Pensilvanija,Virdžinija,Luiziana,Masačusetsas,Naujasis Džersis,Oklahoma
|Indiana,Minesota,Misisipė=Misisipis,Misūris,Tenesis,Kanzasas,Kentukis,Nebraska,Naujoji Meksika,Šiaurės Karolina,Pietų Karolina,Šiaurės Dakota,Pietų Dakota,Viskonsinas
|Merilandas,Arkanzasas,Konektikutas,Delaveras,Aidahas,Ajova,Meinas=Menas,Naujasis Hampšyras,Rod Ailandas,Vermontas,Vakarų Virdžinija,Vajomingas` },

  { id: 'upes', g: 'vandenys', q: 'Lietuvos upė', d: `Nemunas,Neris
|Šventoji,Nevėžis,Dubysa,Venta,Minija,Merkys,Vilnia=Vilnelė
|Šešupė,Mūša,Jūra,Danė=Akmena-Danė,Žeimena,Ūla,Verknė,Strėva,Nemunėlis,Bartuva
|Mituva,Lėvuo,Apaščia,Babrungas,Širvinta,Siesartis,Virinta,Šušvė,Jiesia,Šalčia,Vokė,Virvytė,Varduva,Šyša,Šešuvis,Akmena,Obelis,Tatula,Veiviržas,Salantas
|Kražantė,Ančia,Baltoji Ančia,Lokysta,Nova,Višakis,Pilvė,Rausvė,Jara,Vyžuona,Pyvesa,Kruoja,Daugyvenė,Švėtė,Platonis,Sidabra,Švitinys,Kulpė,Lakaja,Mera,Smeltalė,Ašva,Agluona,Alantas,Sausdravas,Ratnyčia,Skroblus,Musė,Kena,Dysna,Birvėta,Lomena,Praviena,Barupė,Liaudė,Kiršinas,Juosta,Juoda,Įstras,Upytė,Vadakstis,Ringuva,Dabikinė,Šona,Viešinta,Grūda,Varėnė,Gėgė` },
  { id: 'ezerai', g: 'vandenys', q: 'Lietuvos ežeras', d: `Galvė,Plateliai,Drūkšiai
|Tauragnas,Asveja=Dubingių ežeras=Dubingiai,Sartai,Vištytis,Balsys,Rubikiai,Žuvintas
|Dusia,Lūšiai,Rėkyva,Baluošas,Skaistis,Mastis,Talkša,Širvėna,Metelys,Akmena,Druskonis,Zarasas=Zarasaitis
|Dysnai,Luodis,Avilys,Lūkstas,Germantas,Vievis,Dviragis,Bebrusai,Virintai,Alaušas,Siesartis,Daugai,Totoriškės,Obelija,Luka=Bernardinai,Gulbinai,Ilgis
|Aisetas,Baltieji Lakajai,Juodieji Lakajai,Vilkokšnis,Paršežeris,Biržulis,Žeimenys,Kretuonas,Ūkojas,Asalnai,Dringis,Dringykštis,Seirijis,Ančia,Veisiejis,Čičirys,Suvingis,Šventas,Tapeliai,Linkmenas,Erzvėtas,Luokesai,Spindžius,Baltys` },

  { id: 'medziai', g: 'augalai', q: 'Lietuvoje augantis medis', d: `Ąžuolas,Beržas,Eglė,Pušis,Klevas
|Liepa,Kaštonas,Obelis,Drebulė,Gluosnis,Šermukšnis,Uosis
|Kriaušė,Vyšnia,Slyva,Alksnis=Juodalksnis=Baltalksnis,Tuopa,Ieva,Maumedis,Guoba,Akacija=Robinija
|Skroblas,Skirpstas,Kėnis,Bukas,Trešnė,Tuja,Riešutmedis=Graikinis riešutmedis,Vinkšna,Karklas,Gudobelė
|Kukmedis,Blindė,Platanas,Gledičija,Cūga,Pocūgė,Kiparisas,Katalpa,Ginkmedis=Ginkgas,Abrikosas,Persikas,Šilkmedis` },
  { id: 'grybai', g: 'augalai', q: 'Valgomas grybas, augantis Lietuvoje', d: `Baravykas,Voveraitė
|Raudonviršis,Lepšė,Kazlėkas,Kelmutis,Ūmėdė
|Rudmėsė,Žaliuokė,Pievagrybis,Bobausis,Šilbaravykis,Kreivabudė
|Briedžiukas,Gudukas,Makavykas,Žvynabudė,Baltikas,Piengrybis,Paliepis,Aksombaravykis,Trimitėlis=Trimituotis
|Žemtaurė,Pumpotaukšlis,Mėšlagrybis,Dyglutis=Dygliagrybis,Musiagaudė,Raukšlėtūnis=Raukšliabudis,Gleivabudė,Kukurdvelkis` },
  { id: 'uogos', g: 'augalai2', q: 'Uoga, kurią galima valgyti', d: `Braškė,Mėlynė,Avietė,Žemuogė
|Gervuogė,Spanguolė,Bruknė,Agrastas,Serbentas=Juodasis serbentas=Raudonasis serbentas,Vynuogė,Šilauogė
|Šaltalankis,Aronija,Šermukšnis,Erškėtuogė,Tekšė,Vaivoras,Arbūzas
|Svarainis,Šeivauogė,Goji=Ožerškis,Putinas,Ieva,Raugerškis,Katuogė,Sausmedis,Šilkmedis
|Medlieva,Dumplūnė=Fizalis,Varnauogė,Gudobelė,Sedula,Citrinvytis,Aktinidija,Akai` },
  { id: 'darzoves', g: 'augalai2', q: 'Daržovė', d: `Morka,Bulvė,Agurkas,Pomidoras,Kopūstas,Svogūnas
|Burokas=Burokėlis,Česnakas,Paprika,Ridikas=Ridikėlis,Salotos=Salota,Moliūgas,Brokolis=Brokoliai
|Cukinija,Žiedinis kopūstas=Kalafioras,Špinatas=Špinatai,Žirnis=Žirniai,Baklažanas,Salieras,Pupelės=Pupelė,Krapai=Krapas,Kukurūzas,Poras
|Rūgštynė=Rūgštynės,Ropė,Batatas,Šparagas=Smidras,Petražolė,Briuselio kopūstas,Kaliaropė,Pastarnokas,Pupa=Pupos,Rukola=Gražgarstė,Krienas,Patisonas
|Artišokas,Pankolis,Topinambas,Griežtis,Mangoldas,Daikonas,Lapinis kopūstas,Pekino kopūstas,Ybiškė=Okra,Rabarbaras,Čiajotas=Čajotė,Sėjamoji pipirnė=Pipirnė` },

  { id: 'zinduoliai', g: 'gyvunai', q: 'Laukinis žinduolis, gyvenantis Lietuvoje', d: `Vilkas,Lapė,Šernas,Stirna,Briedis,Kiškis=Pilkasis kiškis=Baltasis kiškis
|Ežys,Bebras,Voverė,Lūšis,Barsukas,Kurmis,Elnias=Taurusis elnias,Meška=Rudasis lokys=Lokys
|Stumbras,Ūdra,Kiaunė=Miškinė kiaunė=Akmeninė kiaunė,Usūrinis šuo=Mangutas,Šikšnosparnis,Pelė,Žiurkė,Šeškas,Ruonis
|Audinė,Žebenkštis,Šermuonėlis,Kirstukas,Danielius,Pelėnas,Ondatra,Miegapelė,Šakalas=Auksaspalvis šakalas,Muflonas
|Lazdyninė miegapelė,Didžioji miegapelė,Ąžuolinė miegapelė,Beržinė sicista=Sicista,Ausylis=Rudasis ausylis,Europinis plačiaausis=Plačiaausis,Rudasis nakviša=Nakviša,Šikšniukas,Vandeninis pelėausis=Pelėausis,Jūrų kiaulė,Dėmėtasis elnias` },
  { id: 'pauksciai', g: 'gyvunai', q: 'Lietuvoje sutinkamas laukinis paukštis', d: `Gandras,Žvirblis,Varna,Zylė,Balandis,Kregždė
|Genys,Gulbė,Antis,Pelėda,Kėkštas,Šarka,Varnėnas,Gegutė,Erelis,Lakštingala,Žuvėdra=Kiras
|Vieversys,Gervė,Strazdas,Kormoranas,Garnys,Vanagas,Sniegena,Kikilis,Žąsis,Pempė,Suopis,Kovas,Kuosa,Kielė,Apuokas,Sakalas,Čiurlys
|Fazanas,Tetervinas,Kurtinys,Slanka,Putpelė,Volungė,Meleta,Liepsnelė,Dagilis,Nendrinė lingė=Lingė,Peslys,Tulžys,Svirbelis,Karklažvirblis,Laukys,Kragas,Dančiasnapis,Baublys,Griežlė,Bukutis,Karetaitė,Raudonuodegė,Kurapka,Jerubė,Alksninukas,Kranklys=Krankliai,Musinukė,Pečialinda,Devynbalsė
|Kukutis,Žalvarnis,Tilvikas,Lėlys,Meldinė nendrinukė=Nendrinukė,Riešutinė,Eglinis kryžiasnapis=Kryžiasnapis,Avocetė=Avosetė,Gaidukas,Stulgys,Griciukas,Kuolinga,Vištvanagis=Paukštvanagis,Erelis žuvininkas=Žuvininkas,Ibisas,Nykštukas,Medšarkė,Sėjikas,Klykuolė,Smailiauodegė,Vandeninis strazdas,Jūrinė antis=Urvinė antis` },
  { id: 'zuvys', g: 'gyvunai2', q: 'Žuvis, gyvenanti Lietuvos vandenyse', d: `Lydeka,Karpis,Ešerys
|Karšis,Kuoja,Šamas,Ungurys,Karosas,Lynas,Strimelė,Lašiša,Upėtakis
|Sterkas=Starkis,Stinta,Plekšnė,Menkė,Šlakis,Vėgėlė,Raudė,Pūgžlys,Žiobris
|Salatis,Šapalas,Aukšlė,Plakis,Meknė,Gružlys,Kiršlys,Seliava,Sykas,Dyglė,Bretlingis=Šprotas,Vėjažuvė,Baltasis amūras=Amūras,Plačiakaktis,Otas
|Ūsorius,Eršketas,Perpelė,Skersnukis,Strepetys,Rainė,Srovinė aukšlė,Kirtiklis,Vijūnas,Šlyžys,Kūjagalvis,Kartuolė,Saulažuvė,Ožka,Nuodėgulis grundalas=Grundalas=Juodažiotis grundalas,Nėgė=Upinė nėgė` },

  { id: 'elementai', g: 'mokslas', q: 'Cheminis elementas', d: `Deguonis,Vandenilis,Auksas,Geležis,Anglis,Sidabras
|Helis,Azotas,Varis,Natris,Kalis,Kalcis,Magnis,Aliuminis,Chloras,Siera,Švinas,Gyvsidabris,Uranas
|Litis,Fluoras,Neonas,Silicis,Fosforas,Cinkas,Jodas,Nikelis,Titanas,Chromas,Alavas,Platina,Argonas,Radis,Kobaltas,Manganas,Volframas,Plutonis
|Berilis,Boras,Bromas,Arsenas,Selenas,Kriptonas,Ksenonas,Radonas,Baris,Cezis,Kadmis,Bismutas,Polonis,Paladis,Vanadis,Galis,Germanis,Stroncis,Rubidis,Molibdenas,Cirkonis,Iridis,Stibis,Skandis,Francis
|Itris,Niobis,Technecis,Rutenis,Rodis,Indis,Telūras,Lantanas,Ceris,Prazeodimis,Neodimis,Prometis,Samaris,Europis,Gadolinis,Terbis,Disprozis,Holmis,Erbis,Tulis,Iterbis,Liutecis,Hafnis,Tantalas,Renis,Osmis,Talis,Astatas,Aktinis,Toris,Protaktinis,Neptūnis,Americis,Kiuris,Berklis,Kalifornis,Einšteinis,Fermis,Mendelevis,Nobelis,Lorensis,Rezerfordis,Dubnis,Syborgis=Seaborgis,Boris,Hasis,Meitneris,Darmštatis,Rentgenis,Kopernikis,Nihonis,Flerovis,Moskovis,Livermoris,Tenesinas,Oganesonas` },
  { id: 'palydovai', g: 'mokslas', q: 'Planetos ar nykštukinės planetos palydovas', d: `Mėnulis|Titanas,Europa|Ganimedas,Kalista,Ijo=Io=Ija,Fobas=Fobos|Deimas=Deimos,Encelatas=Enceladas,Tritonas,Charonas|Mimas,Japetas,Rėja,Dionė,Tetija=Tetis,Oberonas,Titanija,Miranda,Arielis,Umbrielis,Hiperionas,Febė,Nereidė,Protėjas,Janas,Pandora,Prometėjas,Amaltėja,Himalija,Hidra,Niktė=Niksas,Stiksas,Kerberas=Kerberis` },
  { id: 'organai', g: 'mokslas2', q: 'Žmogaus vidaus organas', d: `Širdis,Plaučiai=Plautis,Kepenys=Kepenis|Inkstai=Inkstas,Skrandis,Smegenys=Galvos smegenys,Žarnynas=Žarnos=Žarna|Kasa,Blužnis,Šlapimo pūslė,Gimda,Skydliaukė,Plonoji žarna=Plonasis žarnynas,Storoji žarna=Storasis žarnynas|Tulžies pūslė,Stemplė,Trachėja=Gerklos,Kiaušidės=Kiaušidė,Apendiksas=Aklosios žarnos apendiksas,Prostata=Priešinė liauka,Diafragma|Antinksčiai=Antinkstis,Užkrūčio liauka=Čiobrialiaukė=Timusas,Hipofizė=Posmegeninė liauka,Kankorėžinė liauka=Epifizė,Bronchai=Bronchas,Dvylikapirštė žarna,Šlapimtakis=Šlapimtakiai,Kiaušintakis=Kiaušintakiai,Tiesioji žarna,Prieskydinė liauka` },
  { id: 'programavimas', g: 'mokslas2', q: 'Programavimo kalba', d: `Python,JavaScript=JS,Java|C++,C,C#=C Sharp,PHP|TypeScript,Ruby,Swift,Pascal,Go=Golang,Rust,SQL,Scratch,Lua=Luau|Kotlin,Basic=Visual Basic=QBasic,R,Assembler=Asembleris=Assembly,Perl,Matlab,Scala,Dart,Delphi,Haskell|Cobol,Fortran,Lisp,Prolog,Erlang,Elixir,Julia,Ada,Smalltalk,Clojure,OCaml,F#,Objective-C=Objective C,Groovy,Zig,Nim,Scheme,Logo,Brainfuck,Algol,Bash,PowerShell,Solidity,Crystal` },

  { id: 'rasytojai', g: 'kultura', q: 'Lietuvių rašytojas arba poetas (užtenka pavardės)', p: 1, d: `Donelaitis,Maironis=Mačiulis,Biliūnas,Žemaitė=Žymantienė
|Mažvydas,Baranauskas,Vaižgantas=Tumas-Vaižgantas=Tumas,Krėvė=Krėvė-Mickevičius=Mickevičius,Marcinkevičius,Nėris,Kudirka,Daukantas
|Sruoga,Škėma,Mačernis,Radauskas,Geda,Vienuolis=Žukauskas-Vienuolis,Šatrijos Ragana=Ragana=Pečkauskaitė,Lazdynų Pelėda=Pelėda,Degutytė,Mieželaitis,Granauskas,Ivanauskaitė,Cvirka
|Binkis,Brazdžionis,Aistis,Miškinis,Mackus,Mekas,Sabaliauskaitė,Aputis,Gavelis,Kunčinas,Šaltenis,Avyžius,Boruta,Putinas=Mykolaitis-Putinas,Savickis,Vilkutaitis-Keturakis=Keturakis,Strazdas=Strazdelis=Antanas Strazdas,Martinaitis,Parulskis,Vaičiulaitis,Venclova,Saja
|Poška,Valančius,Rėza,Nyka-Niliūnas=Niliūnas,Bradūnas,Baltakis,Bložė,Baliukonė,Grušas,Zurba,Bubnys,Ostrauskas,Landsbergis,Šerelytė,Radvilavičiūtė,Černiauskaitė,Kajokas,Platelis,Navakas,Vaičiūnaitė,Juškaitis,Gira,Kirša,Šimkus,Jasukaitytė,Tulys,Pūkelevičiūtė,Papievis,Jonynas,Marčėnas` },
  { id: 'sekspyras', g: 'kultura', q: 'Viljamo Šekspyro pjesė', d: `Romeo ir Džuljeta,Hamletas|Otelas,Makbetas,Karalius Lyras|Vasarvidžio nakties sapnas,Audra,Venecijos pirklys,Dvyliktoji naktis,Užsispyrėlės sutramdymas=Užsispyrėlės tramdymas|Ričardas III=Ričardas Trečiasis,Julijus Cezaris,Antonijus ir Kleopatra,Daug triukšmo dėl nieko,Kaip jums patinka,Henrikas IV=Henrikas Ketvirtasis,Žiemos pasaka|Henrikas V=Henrikas Penktasis,Henrikas VI=Henrikas Šeštasis,Henrikas VIII=Henrikas Aštuntasis,Ričardas II=Ričardas Antrasis,Koriolanas,Klaidų komedija,Titas Andronikas,Timonas Atėnietis,Troilas ir Kresida,Simbelinas=Cimbelinas,Periklis,Karalius Jonas,Du veroniečiai,Vindzoro šmaikštuolės=Linksmosios vindzorietės,Saikas už saiką=Dilgėlė už dilgėlę,Viskas gerai kas gerai baigiasi,Tuščios meilės pastangos` },
  { id: 'graikai', g: 'mitai', q: 'Graikų mitologijos dievas, deivė ar titanas', d: `Dzeusas,Poseidonas,Hadas=Aidas,Atėnė|Afroditė,Apolonas,Hera,Arėjas,Hermis|Artemidė,Dionisas,Hefaistas,Demetra,Erotas,Kronas,Prometėjas,Atlantas,Nikė|Persefonė,Hestija,Helijas,Gaja=Gėja,Uranas,Temidė,Morfėjas,Panas,Nemesidė,Hekatė,Asklepijas,Eolas|Selenė,Eja=Eos,Hipnas,Tanatas,Tichė,Iridė=Irida,Hebė,Eridė=Erida,Nerėjas,Tritonas,Okeanas,Rėja,Hiperionas,Mnemosinė,Tetija,Leto=Letoja,Nikta=Niktė,Epimetėjas,Japetas,Chaosas,Erebas` },
  { id: 'baltai', g: 'mitai', q: 'Baltų mitologijos dievas ar kita dievybė', d: `Perkūnas|Laima,Žemyna,Gabija,Dievas|Milda,Giltinė,Medeina,Saulė,Velnias=Velinas,Austėja,Ragana|Mėnulis=Mėnuo,Aušrinė,Vakarinė,Patrimpas=Potrimpas,Pikuolis=Patulas=Pykuolis,Bangpūtis,Praamžius=Praamžis,Ragutis,Teliavelis,Jūratė|Andajus,Žvėrūna,Javinė,Dimstipatis,Žemėpatis,Kovas,Gardaitis,Puškaitis,Aušlavis=Auschautas=Aušautas,Bubilas,Upinė,Vaižgantas,Žemininkas,Kremata,Nunadievis,Markopolis,Autrimpas,Indraja,Žiezdrė` },
  { id: 'patiekalai', g: 'maistas', q: 'Lietuvių virtuvės patiekalas ar gaminys', d: `Cepelinai=Cepelinas=Didžkukuliai,Šaltibarščiai,Kugelis=Bulvių plokštainis=Plokštainis
|Kibinai=Kibinas,Vėdarai=Vėdaras,Balandėliai=Balandėlis,Bulviniai blynai=Blynai,Šakotis,Kepta duona,Juoda duona=Duona,Tinginys
|Koldūnai,Kūčiukai=Šližikai,Skilandis,Lašiniai,Varškės sūris=Baltas sūris=Sūris,Virtinukai=Virtiniai,Šaltiena,Gira,Skruzdėlynas,Žemaičių blynai,Barščiai=Burokėlių sriuba,Kisielius=Spanguolių kisielius,Silkė
|Aguonpienis=Aguonų pienas,Žagarėliai,Kastinys,Švilpikai=Švilpikas,Midus,Varškėčiai,Troškinti kopūstai,Kopūstų sriuba,Obuolių sūris,Rūgštynių sriuba,Kraujiniai vėdarai=Kraujiniai,Zrazai,Kindziukas,Meduolis=Meduoliai,Spurgos
|Šiupinys,Cibulynė,Kleckai=Kleckučiai,Šutinys,Pusmarškonė,Bandos=Banda,Juka,Rūgusis pienas=Rūgpienis,Pyragas ragaišis=Ragaišis,Mutinys,Bulbynė,Spirgutė=Spirgynė=Spirgučiai,Krupninkas=Krupnikas,Čenakai,Bulvinė košė=Bulvių košė` },
  { id: 'instrumentai', g: 'menas', q: 'Muzikos instrumentas', d: `Gitara,Pianinas=Fortepijonas,Smuikas,Būgnai=Būgnas,Fleita
|Akordeonas,Saksofonas,Trimitas,Kanklės,Birbynė,Violončelė,Arfa,Vargonai
|Klarnetas,Kontrabosas,Altas,Trombonas,Ukulėlė,Bandžas,Sintezatorius,Ksilofonas,Armonika=Lūpinė armonikėlė=Armonikėlė,Bosinė gitara,Skudučiai,Mandolina,Tūba
|Obojus,Fagotas,Dūdmaišis=Labanoro dūda,Tamburinas,Lamzdelis,Ragai=Ragas,Valtorna,Klavesinas,Skrabalai,Lumzdelis,Liutnia,Balalaika,Timpanai,Kastanjetės,Trikampis,Maraka=Marakasai,Lyra,Bongai
|Teremenas=Tereminas,Sitaras,Cimbolai,Domra,Citra,Pūslinė,Džambė=Djembė,Kachonas=Cajonas,Koto,Didžeridu,Čelesta,Marimba,Vibrafonas,Fisharmonija,Klavikordas,Bandoneonas,Kalimba,Okarina,Hangas,Eufonija=Eufonijas,Kornetas,Flugelhornas=Fliugelhornas,Pano fleita,Gongas,Šamizenas,Daudytė=Daudytės,Šeivamedžio dūdelė,Molinukas=Molinukai,Dambrelis` },
  { id: 'sokiai', g: 'menas', q: 'Šokis', d: `Valsas,Tango,Baletas,Hiphopas=Hip hopas=Hip hop|Polka,Salsa,Samba,Rumba,Čia čia čia=Ča ča ča=Čačača,Breikas=Breikdansas=Breikdancas|Fokstrotas,Lambada,Flamenkas,Kankanas,Bačata,Kadrilis,Suktinis,Pasodoblis,Rokenrolas,Džaivas,Čarlstonas,Klumpakojis|Mazurka,Polonezas,Kizomba,Zumba,Tvistas,Stepas,Malūnas,Gyvataras,Kepurinė,Sirtakis,Makarena,Svingas,Rateliai=Ratelis,Hopakas,Kvikstepas,Mambo|Bolero,Lindihopas=Lindy hop,Menuetas,Gavotas,Čardašas,Merenga=Merengė,Tarantela,Blezdingėlė,Oželis,Mikita,Rezginėlė,Kubilas,Džigūnas,Bugivugis=Boogie woogie,Hula,Žuvelės,Sadutė,Lenciūgėlis,Kalvelis,Krakoviakas,Twerkas=Tverkas,Regetonas,Zuk=Zukas,Haka` },

  { id: 'nba-komandos', g: 'krepsinis', q: 'NBA komanda (miestas ar pavadinimas)', p: 1, d: `Lakers=Los Angeles Lakers,Bulls=Chicago Bulls=Čikaga=Chicago,Warriors=Golden State Warriors=Golden State,Celtics=Boston Celtics=Bostonas=Boston
|Heat=Miami Heat=Majamis=Miami,Cavaliers=Cavs=Cleveland Cavaliers=Klivlendas=Cleveland,Kings=Sacramento Kings=Sakramentas=Sacramento,Knicks=New York Knicks=Niujorkas=New York,Spurs=San Antonio Spurs=San Antonijus=San Antonio,Rockets=Houston Rockets=Hiustonas=Houston
|Nuggets=Denver Nuggets=Denveris=Denver,Mavericks=Mavs=Dallas Mavericks=Dalasas=Dallas,Raptors=Toronto Raptors=Torontas=Toronto,Bucks=Milwaukee Bucks=Milvokis=Milwaukee,76ers=Sixers=Philadelphia 76ers=Filadelfija=Philadelphia,Thunder=Oklahoma City Thunder=Oklahoma=Oklahoma City,Pacers=Indiana Pacers=Indiana,Suns=Phoenix Suns=Finiksas=Phoenix
|Clippers=Los Angeles Clippers=LA Clippers,Nets=Brooklyn Nets=Bruklinas=Brooklyn,Magic=Orlando Magic=Orlandas=Orlando,Pistons=Detroit Pistons=Detroitas=Detroit,Timberwolves=Wolves=Minnesota Timberwolves=Minesota=Minnesota,Trail Blazers=Blazers=Portland Trail Blazers=Portlandas=Portland,Grizzlies=Memphis Grizzlies=Memfis=Memphis
|Jazz=Utah Jazz=Juta=Utah,Hawks=Atlanta Hawks=Atlanta,Hornets=Charlotte Hornets=Šarlotė=Charlotte,Wizards=Washington Wizards=Vašingtonas=Washington,Pelicans=New Orleans Pelicans=Naujasis Orleanas=New Orleans` },
  { id: 'nba-lietuviai', g: 'krepsinis', q: 'NBA žaidęs lietuvis (užtenka pavardės)', p: 1, d: `Sabonis|Valančiūnas,Ilgauskas|Marčiulionis,Jasikevičius,Kleiza,Motiejūnas|Songaila,Macijauskas,Kuzminskas,Buzelis,Jakučionis|Brazdeikis,Sirvydis,Andriuškevičius` },
  { id: 'prezidentai', g: 'zmones', q: 'Lietuvos prezidentas arba vėliau pripažintas valstybės vadovas', p: 1, d: `Nausėda,Grybauskaitė|Adamkus|Smetona,Brazauskas|Paksas,Stulginskis,Grinius|Paulauskas,Žemaitis,Ramanauskas-Vanagas=Ramanauskas=Vanagas` },
  { id: 'automobiliai', g: 'technika', q: 'Automobilių markė', d: `BMW,Audi,Volkswagen=VW=Folksvagenas,Mercedes-Benz=Mercedes=Mersedesas,Toyota,Opel=Opelis
|Volvo,Ford=Fordas,Honda,Nissan,Mazda,Tesla,Porsche,Ferrari,Lamborghini,Renault=Reno,Peugeot,Škoda
|Citroën=Citroen,Fiat=Fiatas,Hyundai,Kia,Subaru,Mitsubishi,Lexus,Jaguar,Land Rover=Range Rover,Jeep,Seat,Bentley,Rolls-Royce=Rolls Royce,Bugatti,Chevrolet,Mini=Mini Cooper,Suzuki,Lada,Dacia
|Alfa Romeo,Maserati,Aston Martin,McLaren,Chrysler,Dodge,Cadillac,Saab,Infiniti,Smart,Lancia,Rover,Cupra,Buick,Pontiac,GAZ=Volga,Moskvič=Moskvich,Zaporožietis=ZAZ,BYD,Lotus,Hummer,GMC,Polestar,Genesis,MG,Daewoo
|Koenigsegg,Pagani,Lincoln,Acura,Isuzu,Daihatsu,Trabant,Wartburg,SsangYong=KGM,Oldsmobile,Alpine,Morgan,DS,Lucid,Rivian,Geely,Chery,Great Wall,Nio,Xpeng,UAZ,Abarth,Tatra,Maybach,Plymouth,Saturn,Dongfeng,Zeekr,Ram,Scion,Rimac` },
  { id: 'sportas', g: 'technika', q: 'Olimpinė sporto šaka (vasaros ar žiemos)', d: `Krepšinis,Futbolas,Plaukimas,Tenisas,Tinklinis,Lengvoji atletika
|Boksas,Ledo ritulys,Biatlonas,Dviračių sportas=Dviračiai,Irklavimas,Gimnastika=Sportinė gimnastika,Slidinėjimas=Kalnų slidinėjimas,Dailusis čiuožimas,Imtynės,Rankinis,Badmintonas
|Stalo tenisas,Fechtavimasis,Dziudo,Šaudymas,Sunkioji atletika=Sunkumų kilnojimas,Golfas,Kerlingas=Akmenslydis,Žolės riedulys,Vandensvydis,Snieglenčių sportas=Snieglentės,Greitasis čiuožimas,Riedlenčių sportas=Riedlentės,Banglenčių sportas=Banglentės,Regbis
|Baidarių ir kanojų irklavimas=Baidarės=Kanojos,Buriavimas,Jojimas=Žirginis sportas,Šaudymas iš lanko,Triatlonas,Tekvondo,Šuoliai į vandenį,Bobslėjus,Šuoliai su slidėmis,Lygumų slidinėjimas,Sportinis laipiojimas=Laipiojimas
|Šiuolaikinė penkiakovė=Penkiakovė,Skeletonas,Rogučių sportas=Rogutės,Šiaurės dvikovė,Akrobatinis slidinėjimas=Laisvasis slidinėjimas,Trumpasis takas=Šorttrekas,Meninė gimnastika,Šuoliai ant batuto=Batutas,Dailusis plaukimas=Meninis plaukimas,Breikas=Breikingas,Slidinėjimo alpinizmas=Kalnų slidinėjimo alpinizmas` }
];
