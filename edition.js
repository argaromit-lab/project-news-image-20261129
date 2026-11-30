/* Authored editorial display copy. Source evidence and UTC qualifications: ledger.json. */
'use strict';
window.EDITION = {
  date:'2026-11-29',
  regions:['Europe','E. Europe','Middle East','South Asia','East Asia','SE Asia','Oceania','Latin Am.','N. America','N. Africa','Africa','Space'],
  regionColors:['#1D4ED8','#37526A','#B45309','#9F2855','#A41D24','#0A6557','#14657D','#467139','#623A70','#865220','#24674D','#263E63'],
  metrics:[
    ['186 SEATS','PP + Vox · Reuters',1],['3 TANKERS','Iran claims · Al Jazeera',2],['6,025 DEAD','DR Congo tally · Reuters',4],
    ['70+ KILLED','Opposition toll · AP',5],['54.3% YES','Swiss arms vote · SWI',6],['2–1 DAVIS CUP','Italy beats Spain · AP',10]
  ],
  timeline:[['11:55','Ebola tally reported'],['15:47','Cygnus XL launches'],['21:21','Shenzhou-23 lands'],['22:16','Davis Cup report'],['23:54','Spain count update']],
  leads:[
    {id:1,event:'spain-election-result',place:'Spain',country:'Spain',region:'Europe',field:'Elections',status:'CONFIRMED',outlets:['Reuters','Internazionale'],sources:['spain'],time:'23:54 UTC',scene:'ballot',metric:'186 SEATS',banner:'PP + VOX: 186 OF 350 SEATS\n176 NEEDED · SÁNCHEZ CONCEDES',title:'Spain swings right;\nVox holds the key',fact:'PP 134 + Vox 52, with 99.7% counted.',context:'A coalition deal would bring the far right in.',coordinates:[-3.7,40.4]},
    {id:2,event:'hormuz-tanker-claims',place:'Strait of Hormuz / Iran',country:'Iran / Oman',region:'Middle East',field:'Maritime security',status:'CLAIM',outlets:['Al Jazeera','ABC News'],sources:['hormuz-aj','hormuz-abc'],time:'29 NOV UTC',scene:'hormuz',metric:'3 TANKERS',banner:'IRAN CLAIMS 3 TANKERS HIT\nNO INDEPENDENT CONFIRMATION',title:'Iran claims tankers\nstruck in Hormuz',fact:'Iran reports mine strikes and fires.',context:'No ships named; claims remain unverified.',coordinates:[56.3,26.5]},
    {id:3,event:'zelensky-contact-line-ceasefire',place:'Ukraine / Kyiv',country:'Ukraine',region:'E. Europe',field:'Diplomacy',status:'REPORTED',outlets:['dpa','Al Jazeera','AP'],sources:['kyiv-dpa','kyiv-novinite','ukraine'],time:'10:33 UTC',scene:'kyiv',metric:'101 / 140',banner:'ZELENSKY OFFERS A FRONT-LINE TRUCE\n“STOP WHERE WE ARE”',title:'Zelensky offers\na front-line ceasefire',fact:'Kyiv: 101 of 140 drones downed or jammed.',context:'An offer to halt fighting, not a peace deal.',coordinates:[30.52,50.45]}
  ],
  cards:[
    {id:4,event:'congo-ebola-tally-report',place:'DR Congo',country:'Democratic Republic of the Congo',region:'Africa',field:'Health',status:'OFFICIAL',outlets:['Reuters','Al Jazeera'],sources:['ebola','ebola-aj'],time:'11:55 UTC',scene:'health',metric:'6,025 DEAD',title:'Ebola deaths\npass 6,000',fact:'Sunday report: 12,254 cases; 8 provinces.',coordinates:[25.2,0.5]},
    {id:5,event:'myanmar-airstrike-toll-update',place:'Myanmar',country:'Myanmar',region:'SE Asia',field:'Conflict',status:'CLAIM',outlets:['AP','MyMotherLode'],sources:['myanmar'],time:'16:13 UTC',scene:'school',metric:'70+ KILLED',title:'Airstrike toll\nrises above 70',fact:'Opposition’s toll; junta disputes civilians.',coordinates:[94,20.6]},
    {id:6,event:'swiss-arms-referendum',place:'Switzerland',country:'Switzerland',region:'Europe',field:'Defence',status:'CONFIRMED',outlets:['SWI','Reuters'],sources:['swiss','swiss-reuters'],time:'17:47 UTC',scene:'swiss',metric:'54.3% YES',title:'Swiss vote to ease\narms export rules',fact:'Result: 54.3% yes; Ukraine still excluded.',coordinates:[7.45,46.95]},
    {id:7,event:'taiwan-nuclear-result-report',place:'Taiwan',country:'Taiwan',region:'East Asia',field:'Energy',status:'CONFIRMED',outlets:['AP','MyMotherLode'],sources:['taiwan'],time:'12:02 UTC',scene:'nuclear',metric:'NUCLEAR VOTE',title:'Taiwan reopens\nnuclear debate',fact:'Sunday count report; restarts conditional.',coordinates:[121.56,25.03]},
    {id:8,event:'cygnus-ng25-launch',place:'United States / Space',country:'United States',region:'Space',field:'Cargo logistics',status:'OFFICIAL',outlets:['NASA','SpaceX'],sources:['cygnus-nasa','cygnus-spacex'],time:'15:47 UTC',scene:'rocket',metric:'15:47 UTC',title:'Cygnus XL cargo\nheads to the ISS',fact:'About 5 tonnes; station capture due Dec 1.',coordinates:[-80.58,28.56]},
    {id:9,event:'shenzhou23-landing',place:'China / Inner Mongolia',country:'China',region:'Space',field:'Human spaceflight',status:'OFFICIAL',outlets:['Xinhua','Reuters'],sources:['landing-xinhua','landing-reuters','landing-timetable'],time:'21:21 UTC',scene:'landing',metric:'21:21 UTC',title:'Shenzhou-23\ncrew lands in China',fact:'Lands at 21:21 UTC in Inner Mongolia.',coordinates:[100.3,41]},
    {id:10,event:'davis-cup-final-result',place:'Italy / Bologna',country:'Italy',region:'Europe',field:'Tennis',status:'CONFIRMED',outlets:['AP','TNB'],sources:['davis-ap','davis'],time:'22:16 UTC',scene:'tennis',metric:'ITALY 2–1',title:'Italy wins fourth\nstraight Davis Cup',fact:'Musetti / Vavassori seal deciding doubles.',coordinates:[11.34,44.49]},
    {id:11,event:'qatar-grand-prix-result',place:'Qatar / Lusail',country:'Qatar',region:'Middle East',field:'Motorsport',status:'CONFIRMED',outlets:['BBC','F1 History'],sources:['qatar-bbc','qatar-history'],time:'29 NOV UTC',scene:'racing',metric:'ANTONELLI WINS',title:'Antonelli wins\nthe Qatar Grand Prix',fact:'Mercedes 1–2; Russell trails by 31.476s.',coordinates:[51.45,25.49]},
    {id:12,event:'ukraine-sunday-strikes',place:'Ukraine',country:'Ukraine',region:'E. Europe',field:'Conflict',status:'OFFICIAL',outlets:['AP','France 24'],sources:['ukraine','kyiv-f24'],time:'16:24 UTC',scene:'city',metric:'5 KILLED',title:'Strikes kill five\nacross Ukraine',fact:'Sunday official update; homes damaged.',coordinates:[31,49]},
    {id:13,event:'opec-november-meeting',place:'Oil / OPEC+',country:'Saudi Arabia',region:'Middle East',field:'Energy',status:'REPORTED',outlets:['AP','MyMotherLode'],sources:['opec'],time:'21:09 UTC',scene:'oil',metric:'2027 UNSET',title:'OPEC+ leaves\noutput targets unclear',fact:'No new 2027 targets disclosed at meeting.',coordinates:[46.7,24.7]}
  ],
  briefs:[
    {id:14,event:'crete-sunday-rescues',copy:'Crete: 245 rescued; shelters stretched',outlet:'Reuters',source:'greece',status:'OFFICIAL',region:'Europe',field:'Migration',coordinates:[25.13,35.34]},
    {id:15,event:'pakistan-saudi-deployment-announcement',copy:'Pakistan pledges troops for Saudi defence',outlet:'AP',source:'saudi',status:'OFFICIAL',region:'South Asia',field:'Defence',coordinates:[73.05,33.7]},
    {id:16,event:'zajira-political-clashes',copy:'Bangladesh: political clashes kill two',outlet:'AP',source:'bangladesh',status:'REPORTED',region:'South Asia',field:'Political violence',coordinates:[90.3,23.4]},
    {id:17,event:'luxon-wong-coalition-meeting',copy:'NZ: Luxon seeks new coalition partner',outlet:'Reuters',source:'nz',status:'OFFICIAL',region:'Oceania',field:'Governance',coordinates:[174.78,-41.29]},
    {id:18,event:'netanyahu-eisenkot-meeting',copy:'Israel: unity talks end without a deal',outlet:'AP',source:'unity',status:'REPORTED',region:'Middle East',field:'Governance',coordinates:[35.2,31.77]},
    {id:19,event:'gaza-isf-pilot-approval',copy:'Gaza: force pilot gets limited mandate',outlet:'Reuters',source:'gaza-force',status:'OFFICIAL',region:'Middle East',field:'Peacekeeping',coordinates:[34.45,31.5]},
    {id:20,event:'iran-intelligence-overhaul',copy:'Iran orders intelligence overhaul',outlet:'Reuters',source:'iran-leader',status:'OFFICIAL',region:'Middle East',field:'Intelligence',coordinates:[51.4,35.7]},
    {id:21,event:'houthi-ceasefire-initiative',copy:'Houthis offer truce via Oman; no deal',outlet:'AP',source:'saudi',status:'CLAIM',region:'Middle East',field:'Diplomacy',coordinates:[44.2,15.35]},
    {id:22,event:'coalition-yemen-peace-roadmap',copy:'Yemen coalition backs peace roadmap',outlet:'Reuters',source:'yemen-peace',status:'OFFICIAL',region:'Middle East',field:'Diplomacy',coordinates:[46.7,24.7]},
    {id:23,event:'iraq-iran-border-meeting',copy:'Iraq and Iran discuss border security',outlet:'Reuters',source:'iran-border',status:'OFFICIAL',region:'Middle East',field:'Security',coordinates:[51.4,35.7]},
    {id:24,event:'libya-drug-bust-disclosure',copy:'Libya discloses 105,000-pill seizure',outlet:'Reuters',source:'libya',status:'OFFICIAL',region:'N. Africa',field:'Crime',coordinates:[14.6,24.95]},
    {id:25,event:'baobab-rescue-sunday-report',copy:'S. Africa report: replanted baobabs at risk',outlet:'AP',source:'baobab',status:'REPORTED',region:'Africa',field:'Biodiversity',coordinates:[31.3,-24.4]},
    {id:26,event:'ol-pejeta-ceo-arrest',copy:'Kenya: conservancy CEO held over tusks',outlet:'AP',source:'kenya',status:'OFFICIAL',region:'Africa',field:'Conservation',coordinates:[36.96,0.01]},
    {id:27,event:'qah-camp-sunday-photo-report',copy:'Syria camp report: return still out of reach',outlet:'AP',source:'syria',status:'REPORTED',region:'Middle East',field:'Humanitarian',coordinates:[36.7,36.3]},
    {id:28,event:'beirut-inclusive-road-race',copy:'Beirut: blind runners finish with guides',outlet:'AP',source:'beirut',status:'CONFIRMED',region:'Middle East',field:'Disability rights',coordinates:[35.5,33.9]},
    {id:29,event:'nations-championship-rugby-final',copy:'France beats S. Africa 40–34 for rugby title',outlet:'AP',source:'rugby',status:'CONFIRMED',region:'Europe',field:'Team sport',coordinates:[-0.33,51.45]},
    {id:30,event:'nz-india-test-day3',copy:'Cricket: NZ lead India by 243 after day 3',outlet:'AP',source:'cricket',status:'CONFIRMED',region:'Oceania',field:'Team sport',coordinates:[172.63,-43.53]},
    {id:31,event:'swiss-pension-vat-referendum',copy:'Swiss reject pension VAT; CHF4.3bn gap',outlet:'SWI',source:'swiss',status:'CONFIRMED',region:'Europe',field:'Pensions',coordinates:[7.45,46.95]},
    {id:32,event:'swiss-marriage-tax-referendum',copy:'Swiss marriage-tax plan: 58.9% vote no',outlet:'SWI',source:'swiss',status:'CONFIRMED',region:'Europe',field:'Taxation',coordinates:[7.45,46.95]},
    {id:33,event:'swiss-fireworks-referendum',copy:'Swiss: 59.8% curb noisy private fireworks',outlet:'SWI',source:'swiss',status:'CONFIRMED',region:'Europe',field:'Environment',coordinates:[7.45,46.95]},
    {id:34,event:'thanksgiving-return-travel-sunday',copy:'US holiday return faces weather delays',outlet:'AP',source:'us-travel',status:'REPORTED',region:'N. America',field:'Transport',coordinates:[-74,40.64]},
    {id:35,event:'sara-duterte-testimony-announcement',copy:'Sara Duterte to testify Friday, lawyer says',outlet:'Reuters',source:'vp',status:'REPORTED',region:'SE Asia',field:'Constitutional law',coordinates:[120.98,14.6]},
    {id:36,event:'papuan-delegation-travel-permission',copy:'Papuan delegates cleared for Vanuatu trip',outlet:'RNZ',source:'papua',status:'REPORTED',region:'SE Asia',field:'Indigenous rights',coordinates:[115.17,-8.75]},
    {id:37,event:'mike-love-death-sunday-report',copy:'Mike Love, 85: Saturday death reported',outlet:'Reuters',source:'mike-love',status:'REPORTED',region:'N. America',field:'Culture',coordinates:[-118.24,34.05]},
    {id:38,event:'copper-mountain-giant-slalom-result',copy:'Braathen wins Copper giant slalom by 0.14s',outlet:'Reuters',source:'skiing',status:'CONFIRMED',region:'N. America',field:'Winter sport',coordinates:[-106.15,39.5]},
    {id:39,event:'valencia-motogp-final-result',copy:'Fernandez wins; Marquez retires with 2nd',outlet:'Reuters',source:'motogp',status:'CONFIRMED',region:'Europe',field:'Motorsport',coordinates:[-0.63,39.49]},
    {id:40,event:'jordan-church-attack-final-appeal',copy:'Jordan church-attack sentences upheld',outlet:'Reuters',source:'jordan',status:'OFFICIAL',region:'Middle East',field:'Justice',coordinates:[35.93,31.95]},
    {id:41,event:'bera-police-station-attack',copy:'Pabna police station attacked; bombs hurled',outlet:'Prothom Alo',source:'bera',status:'REPORTED',region:'South Asia',field:'Security',coordinates:[89.63,24.08]},
    {id:42,event:'iran-rial-record-low',copy:'Iran rial falls to 3m per dollar; costs rise',outlet:'AP',source:'mideast',status:'REPORTED',region:'Middle East',field:'Economy',coordinates:[51.4,35.7]},
    {id:43,event:'belgorod-drone-casualties',copy:'Belgorod: one dead, say Russian officials',outlet:'AP',source:'ukraine',status:'OFFICIAL',region:'E. Europe',field:'Conflict',coordinates:[36.59,50.6]},
    {id:44,event:'ecuador-local-election-voting',copy:'Ecuador holds local vote amid El Niño floods',outlet:'La Jornada',source:'ecuador',status:'REPORTED',region:'Latin Am.',field:'Elections',coordinates:[-78.5,-0.18]},
    {id:45,event:'west-kordofan-drone-deaths',copy:'Sudan: monitors report 14 drone-strike dead',outlet:'AFP',source:'sudan-afp',status:'REPORTED',region:'Africa',field:'Conflict',coordinates:[28.45,12.69]},
    {id:46,event:'to-lam-bilateral-receptions',copy:'Hanoi hosts Myanmar and Thai leaders',outlet:'VGP',source:'hanoi-vgp',status:'OFFICIAL',region:'SE Asia',field:'Regional trade',coordinates:[105.84,21.03]}
  ]
};
window.EDITION.stories = [...window.EDITION.leads,...window.EDITION.cards,...window.EDITION.briefs];
window.EDITION.fields = [...new Set(window.EDITION.stories.map(story=>story.field))];
