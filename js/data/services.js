export const COMPANY_INFO = {
  name: 'D&T CARS s.r.o.',
  address: 'Kočánková 7, 851 04 Bratislava - Petržalka',
  phones: ['0905 228 241', '0908 745 865', '02 62316259'],
  email: 'dtcars@dtcars.sk',
  hours: 'Po – Pi: 8:00 – 17:00',
  mapUrl: 'https://maps.google.com/?q=Ko%C4%8D%C3%A1nkova+7,+851+04+Bratislava'
};

/**
 * 7 interaktívnych zón 3D modelu auta.
 * Súradnice sú v metroch pre normalizovaný 3D model s dĺžkou ~4.5 m (predok auta na +Z, zadok na -Z).
 */
export const CAR_ZONES = [
  {
    id: 'engine',
    shortLabel: 'Motor',
    title: 'Motor a kapota',
    subtitle: 'Motorový priestor, chladenie, batéria a diagnostika',
    icon: 'engine',
    animation: 'hood',
    hotspot: [0, 1.02, 1.52],
    cameraPos: [2.45, 2.05, 3.05],
    cameraTarget: [0, 0.78, 1.35],
    showInHotspots: true,
    services: [
      {
        id: 'eng-oil-filters',
        type: 'service',
        title: 'Výmena motorového oleja a filtrov',
        description: 'Vypustenie starého oleja, výmena olejového, vzduchového a palivového filtra vrátane resetu servisného intervalu.',
        priceMin: 65,
        priceMax: 120,
        timeMin: 45,
        timeMax: 60,
        scaleWithSuv: true
      },
      {
        id: 'eng-diagnostics',
        type: 'service',
        title: 'Počítačová diagnostika motora (OBD)',
        description: 'Načítanie a vyhodnotenie chybových kódov riadiacej jednotky so zrozumiteľným výstupom pre majiteľa.',
        priceMin: 30,
        priceMax: 45,
        timeMin: 30,
        timeMax: 45,
        scaleWithSuv: false
      },
      {
        id: 'eng-battery',
        type: 'service',
        title: 'Kontrola a výmena autobatérie + dobíjania',
        description: 'Záťažový test batérie a alternátora, prípadná montáž novej batérie vrátane kódovania v systéme auta.',
        priceMin: 25,
        priceMax: 60,
        timeMin: 20,
        timeMax: 40,
        scaleWithSuv: false
      },
      {
        id: 'eng-timing',
        type: 'service',
        title: 'Výmena rozvodov a vodnej pumpy',
        description: 'Kompletná výmena rozvodového remeňa alebo reťaze, kladiek a vodného čerpadla podľa intervalu výrobcu.',
        priceMin: 260,
        priceMax: 480,
        timeMin: 180,
        timeMax: 300,
        scaleWithSuv: true
      }
    ],
    symptoms: [
      {
        id: 'sym-hard-start',
        type: 'symptom',
        title: 'Auto ťažko štartuje alebo neštartuje',
        description: 'Preveríme stav autobatérie, štartéra, žhavičov alebo zapaľovacích sviečok a prívod paliva.',
        priceMin: 35,
        priceMax: 95,
        timeMin: 45,
        timeMax: 90,
        scaleWithSuv: false
      },
      {
        id: 'sym-check-engine',
        type: 'symptom',
        title: 'Svieti kontrolka motora na palubovke',
        description: 'Pripojíme vozidlo na diagnostiku, zistíme presnú príčinu poruchy a navrhneme najefektívnejšiu opravu.',
        priceMin: 30,
        priceMax: 65,
        timeMin: 30,
        timeMax: 60,
        scaleWithSuv: false
      },
      {
        id: 'sym-engine-knock',
        type: 'symptom',
        title: 'Nezvyčajné klepanie alebo pískanie z motora',
        description: 'Skontrolujeme klinový remeň, kladky, ložiská, vstrekovače a mechanický stav motora.',
        priceMin: 40,
        priceMax: 140,
        timeMin: 45,
        timeMax: 120,
        scaleWithSuv: true
      },
      {
        id: 'sym-overheat',
        type: 'symptom',
        title: 'Prehrievanie motora alebo únik kvapaliny',
        description: 'Tlaková skúška chladiaceho okruhu, kontrola termostatu, ventilátora a hladiny chladiacej kvapaliny.',
        priceMin: 45,
        priceMax: 130,
        timeMin: 45,
        timeMax: 90,
        scaleWithSuv: true
      }
    ]
  },
  {
    id: 'wheels',
    shortLabel: 'Pneuservis',
    title: 'Kolesá a pneuservis',
    subtitle: 'Prezutie, vyváženie, oprava defektov, predaj pneu a geometria',
    icon: 'wheels',
    animation: 'wheels',
    hotspot: [0.98, 0.44, 1.32],
    cameraPos: [2.75, 0.85, 2.05],
    cameraTarget: [0.85, 0.36, 1.32],
    showInHotspots: true,
    services: [
      {
        id: 'whl-change-balance',
        type: 'service',
        title: 'Sezónne prezutie komplet + vyváženie (4 ks)',
        description: 'Demontáž kolies, prezutie pneumatík na disky, presné laserové vyváženie a kontrola tlaku.',
        priceMin: 40,
        priceMax: 65,
        timeMin: 30,
        timeMax: 45,
        scaleWithSuv: true
      },
      {
        id: 'whl-geometry',
        type: 'service',
        title: '3D geometria prednej a zadnej nápravy',
        description: 'Presné nastavenie zbiehavosti a odklonu kolies, aby auto držalo stopu a pneumatiky sa rovnomerne opotrebúvali.',
        priceMin: 45,
        priceMax: 75,
        timeMin: 45,
        timeMax: 60,
        scaleWithSuv: true
      },
      {
        id: 'whl-storage',
        type: 'service',
        title: 'Sezónne uskladnenie pneumatík / kolies',
        description: 'Bezpečné uloženie vašej sady v optimálnych podmienkach vrátane kontroly hĺbky dezénu pred ďalšou sezónou.',
        priceMin: 30,
        priceMax: 45,
        timeMin: 15,
        timeMax: 20,
        scaleWithSuv: true
      },
      {
        id: 'whl-new-tires',
        type: 'service',
        title: 'Poradenstvo a dodanie nových pneu / diskov',
        description: 'Vyberieme ideálne letné, zimné alebo celoročné pneumatiky aj ALU disky podľa technického preukazu.',
        priceMin: 20,
        priceMax: 50,
        timeMin: 30,
        timeMax: 45,
        scaleWithSuv: true
      }
    ],
    symptoms: [
      {
        id: 'sym-wheel-vibration',
        type: 'symptom',
        title: 'Trasenie volantu pri vyššej rýchlosti',
        description: 'Najčastejšie ide o nevyvážené kolesá, poškodený disk alebo vôľu v zavesení kolies.',
        priceMin: 25,
        priceMax: 60,
        timeMin: 30,
        timeMax: 50,
        scaleWithSuv: true
      },
      {
        id: 'sym-puncture',
        type: 'symptom',
        title: 'Defekt alebo postupný únik tlaku',
        description: 'Nájdenie miesta úniku vo vodnom kúpeli, odborná oprava prierazu alebo výmena netesného ventilu.',
        priceMin: 18,
        priceMax: 35,
        timeMin: 20,
        timeMax: 35,
        scaleWithSuv: true
      },
      {
        id: 'sym-pulling-side',
        type: 'symptom',
        title: 'Auto ťahá do jednej strany alebo derie pneu',
        description: 'Skontrolujeme tlak v pneumatikách, čapy nápravy a nastavíme presnú 3D geometriu kolies.',
        priceMin: 45,
        priceMax: 85,
        timeMin: 45,
        timeMax: 75,
        scaleWithSuv: true
      }
    ]
  },
  {
    id: 'brakes',
    shortLabel: 'Brzdy',
    title: 'Brzdový systém',
    subtitle: 'Platničky, brzdové kotúče, strmene a brzdová kvapalina',
    icon: 'brakes',
    animation: 'brakes',
    hotspot: [-0.98, 0.44, 1.32],
    cameraPos: [-2.65, 0.78, 2.02],
    cameraTarget: [-0.85, 0.36, 1.32],
    showInHotspots: true,
    services: [
      {
        id: 'brk-pads-discs',
        type: 'service',
        title: 'Výmena brzdových platničiek a kotúčov (1 náprava)',
        description: 'Kompletná výmena opotrebovaných kotúčov a doštičiek vrátane vyčistenia a premazania vodiacich čapov strmeňa.',
        priceMin: 135,
        priceMax: 245,
        timeMin: 60,
        timeMax: 105,
        scaleWithSuv: true
      },
      {
        id: 'brk-pads-only',
        type: 'service',
        title: 'Výmena brzdových platničiek (1 náprava)',
        description: 'Demontáž starých doštičiek, kontrola hrúbky kotúčov a montáž nových platničiek pre spoľahlivý brzdný účinok.',
        priceMin: 75,
        priceMax: 130,
        timeMin: 45,
        timeMax: 60,
        scaleWithSuv: true
      },
      {
        id: 'brk-fluid',
        type: 'service',
        title: 'Výmena a odvzdušnenie brzdovej kvapaliny',
        description: 'Zmeranie bodu varu a výmena starej kvapaliny (odporúča sa každé 2 roky) pre pevný a bezpečný brzdový pedál.',
        priceMin: 35,
        priceMax: 55,
        timeMin: 30,
        timeMax: 45,
        scaleWithSuv: false
      }
    ],
    symptoms: [
      {
        id: 'sym-brake-squeal',
        type: 'symptom',
        title: 'Pískanie alebo škrípanie pri brzdení',
        description: 'Zvyčajne signalizuje opotrebované brzdové platničky alebo znečistený brzdový mechanizmus. Kontrolu netreba odkladať.',
        priceMin: 30,
        priceMax: 140,
        timeMin: 30,
        timeMax: 75,
        scaleWithSuv: true
      },
      {
        id: 'sym-brake-pulse',
        type: 'symptom',
        title: 'Pulzovanie pedála alebo trasenie pri brzdení',
        description: 'Častý prejav zvlnených brzdových kotúčov alebo zatuhnutého brzdového strmeňa.',
        priceMin: 110,
        priceMax: 240,
        timeMin: 60,
        timeMax: 105,
        scaleWithSuv: true
      },
      {
        id: 'sym-soft-pedal',
        type: 'symptom',
        title: 'Mäkký brzdový pedál alebo slabší brzdný účinok',
        description: 'Okamžitá kontrola tesnosti brzdového okruhu, stavu kvapaliny a posilňovača bŕzd.',
        priceMin: 40,
        priceMax: 115,
        timeMin: 40,
        timeMax: 90,
        scaleWithSuv: false
      }
    ]
  },
  {
    id: 'cabin',
    shortLabel: 'Klíma & Interiér',
    title: 'Interiér a klimatizácia',
    subtitle: 'Plnenie klimatizácie, dezinfekcia ozónom, kabínový filter a elektronika',
    icon: 'cabin',
    animation: 'doors',
    hotspot: [0.92, 1.05, 0.12],
    cameraPos: [3.15, 1.75, 0.55],
    cameraTarget: [0.1, 0.88, 0.08],
    showInHotspots: true,
    services: [
      {
        id: 'cab-ac-refill',
        type: 'service',
        title: 'Plnenie a servis klimatizácie (R134a / R1234yf)',
        description: 'Odsatie starého chladiva, vákuový test tesnosti, doplnenie nového chladiva a mazacieho oleja pre kompresor.',
        priceMin: 55,
        priceMax: 115,
        timeMin: 45,
        timeMax: 60,
        scaleWithSuv: false
      },
      {
        id: 'cab-ozone',
        type: 'service',
        title: 'Dezinfekcia klimatizácie a interiéru ozónom',
        description: 'Hĺbkové čistenie prieduchov ventilácie a kabíny ozónom — zničí baktérie, plesne, vírusy aj nepríjemný zápach.',
        priceMin: 28,
        priceMax: 42,
        timeMin: 30,
        timeMax: 40,
        scaleWithSuv: false
      },
      {
        id: 'cab-filter',
        type: 'service',
        title: 'Výmena kabínového (peľového) filtra',
        description: 'Osadenie nového filtra s aktívnym uhlím pre čistý vzduch bez prachu, peľu a zahmlievania skiel.',
        priceMin: 25,
        priceMax: 45,
        timeMin: 15,
        timeMax: 25,
        scaleWithSuv: false
      }
    ],
    symptoms: [
      {
        id: 'sym-ac-warm',
        type: 'symptom',
        title: 'Klíma slabo chladí alebo fúka teplý vzduch',
        description: 'Zvyčajne chýba chladivo alebo je netesnosť v chladiči či spojoch klimatizácie. Overíme tesnosť a doplníme systém.',
        priceMin: 55,
        priceMax: 135,
        timeMin: 45,
        timeMax: 75,
        scaleWithSuv: false
      },
      {
        id: 'sym-ac-smell',
        type: 'symptom',
        title: 'Zápach z ventilácie pri zapnutí kúrenia či klímy',
        description: 'Odstránime baktérie z výparníka dezinfekciou ozónom a vymeníme zanesený kabínový filter.',
        priceMin: 45,
        priceMax: 75,
        timeMin: 40,
        timeMax: 60,
        scaleWithSuv: false
      },
      {
        id: 'sym-foggy-windows',
        type: 'symptom',
        title: 'Časté zahmlievanie okien v interiéri',
        description: 'Skontrolujeme priechodnosť odtokov, stav peľového filtra a funkčnosť klapky vnútorného okruhu.',
        priceMin: 30,
        priceMax: 65,
        timeMin: 30,
        timeMax: 50,
        scaleWithSuv: false
      }
    ]
  },
  {
    id: 'body',
    shortLabel: 'Svetlá & Karoséria',
    title: 'Karoséria, svetlá a sklá',
    subtitle: 'Nastavenie svetlometov, žiarovky, stierače a oprava plastov/nárazníkov',
    icon: 'body',
    animation: 'lights',
    hotspot: [0.58, 0.72, 2.15],
    cameraPos: [1.95, 1.15, 4.05],
    cameraTarget: [0, 0.65, 1.95],
    showInHotspots: true,
    services: [
      {
        id: 'bdy-headlights-aim',
        type: 'service',
        title: 'Nastavenie geometrie svetlometov + výmena žiaroviek',
        description: 'Presné zoradenie sklonu stretávacích a diaľkových svetiel na regloskope, aby ste videli dobre a neoslňovali.',
        priceMin: 20,
        priceMax: 45,
        timeMin: 20,
        timeMax: 35,
        scaleWithSuv: false
      },
      {
        id: 'bdy-headlights-polish',
        type: 'service',
        title: 'Renovácia a leštenie zažltnutých svetlometov',
        description: 'Viacstupňové brúsenie, leštenie a UV ochranná vrstva na oba predné svetlomety pre lepšiu svietivosť v noci.',
        priceMin: 45,
        priceMax: 75,
        timeMin: 45,
        timeMax: 70,
        scaleWithSuv: false
      },
      {
        id: 'bdy-wipers-glass',
        type: 'service',
        title: 'Výmena stieračov, ostrekovačov a kontrola čelného skla',
        description: 'Montáž kvalitných stieračov, kontrola trysiek a čerpadla ostrekovačov vrátane kontroly prasklín skla.',
        priceMin: 20,
        priceMax: 55,
        timeMin: 15,
        timeMax: 30,
        scaleWithSuv: false
      }
    ],
    symptoms: [
      {
        id: 'sym-dim-lights',
        type: 'symptom',
        title: 'Svetlá slabo svietia alebo jedna strana nesvieti',
        description: 'Overíme žiarovku/xenónovú výbojku, poistky a konektory, prípadne navrhneme preleštenie zašednutých krytov.',
        priceMin: 20,
        priceMax: 80,
        timeMin: 20,
        timeMax: 45,
        scaleWithSuv: false
      },
      {
        id: 'sym-bumper-damage',
        type: 'symptom',
        title: 'Uvoľnený nárazník, kryt pod motorom alebo zrkadlo',
        description: 'Bezpečné uchytenie plastových dielov, výmena poškodených úchytov alebo zabezpečenie náhradného dielu.',
        priceMin: 35,
        priceMax: 120,
        timeMin: 30,
        timeMax: 90,
        scaleWithSuv: true
      }
    ]
  },
  {
    id: 'exhaust',
    shortLabel: 'Podvozok & Výfuk',
    title: 'Výfukový systém a podvozok',
    subtitle: 'Zadná náprava, tlmiče, pružiny, ramená a výfukové potrubie',
    icon: 'exhaust',
    animation: 'exhaust',
    hotspot: [0, 0.42, -2.18],
    cameraPos: [-2.15, 0.95, -4.15],
    cameraTarget: [0, 0.42, -1.75],
    showInHotspots: true,
    services: [
      {
        id: 'exh-chassis-check',
        type: 'service',
        title: 'Kompletná kontrola podvozku a náprav na zdviháku',
        description: 'Dôkladná kontrola vôlí čapov, silentblokov, tlmičov, ložísk a korózie výfukového potrubia.',
        priceMin: 25,
        priceMax: 40,
        timeMin: 30,
        timeMax: 40,
        scaleWithSuv: true
      },
      {
        id: 'exh-shocks',
        type: 'service',
        title: 'Výmena tlmičov alebo pružín (1 náprava)',
        description: 'Výmena opotrebovaných tlmičov vrátane horného uloženia a prachoviek pre stabilitu a komfort na nerovnostiach.',
        priceMin: 145,
        priceMax: 270,
        timeMin: 90,
        timeMax: 150,
        scaleWithSuv: true
      },
      {
        id: 'exh-repair',
        type: 'service',
        title: 'Oprava alebo výmena dielu výfuku / pletenca',
        description: 'Zatesnenie alebo výmena poškodeného tlmiča výfuku, pružného spoja a zavesenia potrubia.',
        priceMin: 55,
        priceMax: 180,
        timeMin: 45,
        timeMax: 120,
        scaleWithSuv: true
      }
    ],
    symptoms: [
      {
        id: 'sym-clunking',
        type: 'symptom',
        title: 'Búchanie alebo klepanie od nápravy na nerovnostiach',
        description: 'Typický príznak opotrebovaných tyčiek stabilizátora, čapov ramien alebo uloženia tlmičov.',
        priceMin: 45,
        priceMax: 145,
        timeMin: 45,
        timeMax: 105,
        scaleWithSuv: true
      },
      {
        id: 'sym-loud-exhaust',
        type: 'symptom',
        title: 'Hlučný, dunivý alebo praskajúci výfuk',
        description: 'Zdvihneme vozidlo, nájdeme netesnosť alebo prasknutý pletenec a navrhneme opravu či výmenu časti výfuku.',
        priceMin: 45,
        priceMax: 150,
        timeMin: 40,
        timeMax: 90,
        scaleWithSuv: true
      },
      {
        id: 'sym-bouncy-ride',
        type: 'symptom',
        title: 'Auto sa húpe v zákrutách alebo má dlhšiu brzdnú dráhu',
        description: 'Skontrolujeme tesnosť a účinnosť tlmičov a stav pružín na oboch nápravách.',
        priceMin: 30,
        priceMax: 190,
        timeMin: 30,
        timeMax: 120,
        scaleWithSuv: true
      }
    ]
  },
  {
    id: 'maintenance',
    shortLabel: 'Servis & STK',
    title: 'Pravidelný servis a STK / EK',
    subtitle: 'Predsezónna prehliadka, príprava na STK/EK a kompletný balík údržby',
    icon: 'maintenance',
    animation: 'overview',
    hotspot: [0, 1.56, -0.35],
    cameraPos: [3.85, 2.15, 3.65],
    cameraTarget: [0, 0.72, 0],
    showInHotspots: false,
    services: [
      {
        id: 'mnt-stk-prep',
        type: 'service',
        title: 'Príprava vozidla na STK a emisnú kontrolu',
        description: 'Komplexná kontrola bŕzd, svetiel, podvozku, výfuku, únikov kvapalín a povinnej výbavy pred technickou kontrolou.',
        priceMin: 45,
        priceMax: 75,
        timeMin: 60,
        timeMax: 90,
        scaleWithSuv: true
      },
      {
        id: 'mnt-seasonal',
        type: 'service',
        title: 'Sezónna prehliadka (pred dovolenkou / pred zimou)',
        description: 'Kontrola brzdového systému, akumulátora, nemrznúcich zmesí, pneumatík, stieračov a podvozku.',
        priceMin: 35,
        priceMax: 55,
        timeMin: 40,
        timeMax: 60,
        scaleWithSuv: false
      },
      {
        id: 'mnt-full-inspection',
        type: 'service',
        title: 'Veľká servisná prehliadka (olej + všetky filtre + diagnostika)',
        description: 'Výhodný balík pravidelnej údržby, ktorý pokryje kľúčové prevádzkové náplne a kompletnú kontrolu stavu auta.',
        priceMin: 125,
        priceMax: 215,
        timeMin: 90,
        timeMax: 135,
        scaleWithSuv: true
      }
    ],
    symptoms: [
      {
        id: 'sym-buy-check',
        type: 'symptom',
        title: 'Chcem skontrolovať auto pred kúpou alebo po kúpe',
        description: 'Detailná obhliadka na zdviháku, diagnostika riadiacich jednotiek a odhad najbližších potrebných investícií.',
        priceMin: 55,
        priceMax: 85,
        timeMin: 60,
        timeMax: 90,
        scaleWithSuv: false
      },
      {
        id: 'sym-not-sure',
        type: 'symptom',
        title: 'Neviem presne, čo autu je — chcem nezáväznú obhliadku',
        description: 'Stačí prísť a opísať, čo sa vám nezdá. Vozidlo prezrieme a jasne vám vysvetlíme postup aj cenu pred opravou.',
        priceMin: 25,
        priceMax: 45,
        timeMin: 30,
        timeMax: 45,
        scaleWithSuv: false
      }
    ]
  }
];

export function getZoneById(zoneId) {
  return CAR_ZONES.find((zone) => zone.id === zoneId) || null;
}

export function getAllItems() {
  const result = [];
  for (const zone of CAR_ZONES) {
    for (const item of [...zone.symptoms, ...zone.services]) {
      result.push({ ...item, zoneId: zone.id, zoneTitle: zone.title });
    }
  }
  return result;
}

export function getItemById(itemId) {
  for (const zone of CAR_ZONES) {
    const found = [...zone.symptoms, ...zone.services].find((entry) => entry.id === itemId);
    if (found) {
      return { ...found, zoneId: zone.id, zoneTitle: zone.title };
    }
  }
  return null;
}