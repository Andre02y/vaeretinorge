/**
 * ============================================================
 * NORGES VERSTE VAER - DATABLOKK
 * ============================================================
 * FREMTIDSSIKRING: For a oppdatere dashboardet med nye data,
 * erstatt kun denne filen. Designet endres ikke.
 *
 * Sist oppdatert: 02.01.2027 kl. 02:46
 * Periode sammenlagt: 28.12 - 02.01.2027 (6 dager)
 * Kilde: Frost API (frost.met.no), P1D + timesdata
 * ============================================================
 */

// ---- METADATA ----

export const META = {
  serieNavn: "Norges Verste Vaer",
  dagLabel: "Lørdag 02.01.2027",
  sammenlagtLabel: "28.12 - 02.01.2027 (6 dager)",
  datoOppdatert: "02.01.2027 kl. 02:46",
  rapportVersjon: "v2.2 (norsk tid, live uke, ryddig arkiv, fikset uke/arkiv-logikk)",
  dagLabels: ["Man 28", "Tir 29", "Ons 30", "Tor 31", "Fre 01", "Lør 02"],
};

// ---- DAG-FOR-DAG EI PER FYLKE ----

export const FYLKER_DAG_FOR_DAG = [
  { navn: "Finnmark", dager: [43.1, 37.9, 30.7, 34.5, 35.8, 34.7], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Nordland", dager: [40.6, 31.7, 30.4, 32.2, 33.5, 32.9], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Agder", dager: [33.7, 30.6, 32.0, 37.6, 34.3, 29.9], trend: "Noe bedring (-4.4) - roligere forhold" },
  { navn: "Troms", dager: [41.9, 30.7, 27.3, 30.1, 34.1, 32.7], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Møre og Romsdal", dager: [36.4, 37.7, 28.7, 26.5, 27.2, 27.3], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Vestland", dager: [36.3, 35.0, 31.4, 28.2, 25.6, 25.7], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Trøndelag", dager: [30.7, 32.9, 28.1, 29.4, 29.3, 29.5], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Innlandet", dager: [29.9, 28.5, 29.7, 32.1, 31.2, 27.7], trend: "Noe bedring (-3.5) - roligere forhold" },
  { navn: "Telemark", dager: [28.1, 23.3, 26.1, 32.2, 35.0, 31.1], trend: "Noe bedring (-3.9) - roligere forhold" },
  { navn: "Oslo", dager: [25.1, 20.8, 27.7, 33.4, 39.4, 24.3], trend: "Markant bedring (-15.1) - lavtrykket har passert" },
  { navn: "Østfold", dager: [24.0, 22.1, 27.9, 33.0, 35.1, 26.6], trend: "Markant bedring (-8.5) - lavtrykket har passert" },
  { navn: "Rogaland", dager: [31.6, 27.9, 27.3, 26.9, 28.3, 22.9], trend: "Markant bedring (-5.4) - lavtrykket har passert" },
  { navn: "Buskerud", dager: [26.2, 23.0, 27.1, 30.3, 34.2, 23.8], trend: "Markant bedring (-10.4) - lavtrykket har passert" },
  { navn: "Vestfold", dager: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0], trend: "Stabilt - lite endring fra i gar" },
  { navn: "Akershus", dager: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0], trend: "Stabilt - lite endring fra i gar" },
];

// ---- SAMMENLAGT ----

export const FYLKER_SAMMENLAGT = [
  { navn: "Finnmark", total: 216.7, iDag: 34.7, endringFraIGar: -1.1, plasseringEndring: 0 },
  { navn: "Nordland", total: 201.3, iDag: 32.9, endringFraIGar: -0.6, plasseringEndring: 0 },
  { navn: "Agder", total: 198.1, iDag: 29.9, endringFraIGar: -4.4, plasseringEndring: 0 },
  { navn: "Troms", total: 196.8, iDag: 32.7, endringFraIGar: -1.4, plasseringEndring: 0 },
  { navn: "Møre og Romsdal", total: 183.8, iDag: 27.3, endringFraIGar: 0.1, plasseringEndring: 0 },
  { navn: "Vestland", total: 182.2, iDag: 25.7, endringFraIGar: 0.1, plasseringEndring: 0 },
  { navn: "Trøndelag", total: 179.9, iDag: 29.5, endringFraIGar: 0.2, plasseringEndring: 1 },
  { navn: "Innlandet", total: 179.1, iDag: 27.7, endringFraIGar: -3.5, plasseringEndring: -1 },
  { navn: "Telemark", total: 175.8, iDag: 31.1, endringFraIGar: -3.9, plasseringEndring: 1 },
  { navn: "Oslo", total: 170.7, iDag: 24.3, endringFraIGar: -15.1, plasseringEndring: -1 },
  { navn: "Østfold", total: 168.7, iDag: 26.6, endringFraIGar: -8.5, plasseringEndring: 0 },
  { navn: "Rogaland", total: 164.9, iDag: 22.9, endringFraIGar: -5.4, plasseringEndring: 0 },
  { navn: "Buskerud", total: 164.6, iDag: 23.8, endringFraIGar: -10.4, plasseringEndring: 0 },
  { navn: "Vestfold", total: 0.0, iDag: 0.0, endringFraIGar: 0.0, plasseringEndring: 0 },
  { navn: "Akershus", total: 0.0, iDag: 0.0, endringFraIGar: 0.0, plasseringEndring: 0 },
];

// ---- TOPP 5 STASJONER LØRDAG 02.01.2027 ----

export const STASJONER_PERIODE = [
  { navn: "VARDØ LUFTHAVN - DOMEN", kommune: "VARDØ", fylke: "Finnmark", ei: 62.5, vindkast: 24.9, nedbor: 0, temp: 0, farevarsel: "oransje" },
  { navn: "HASVIK - SLUSKFJELLET", kommune: "HASVIK", fylke: "Finnmark", ei: 59.6, vindkast: 18.4, nedbor: 0, temp: -6.0, farevarsel: "gul" },
  { navn: "FAKKEN", kommune: "KARLSØY", fylke: "Troms", ei: 57.4, vindkast: 20.0, nedbor: 0, temp: -1.7, farevarsel: "gul" },
  { navn: "RASSEGALVARRI", kommune: "KAUTOKEINO", fylke: "Finnmark", ei: 56.3, vindkast: 27.7, nedbor: 0, temp: -11.0, farevarsel: "gul" },
  { navn: "NORDØYAN FYR", kommune: "NÆRØYSUND", fylke: "Trøndelag", ei: 54.1, vindkast: 17.6, nedbor: 0, temp: 1.3, farevarsel: "gul" },
];

// ---- UKENS TOPP 5 STASJONER (sammenlagt) ----

export const STASJONER_UKE = [
  {
    navn: "E134 MIDTLÆGER",
    kommune: "ULLENSVANG",
    fylke: "Vestland",
    totalEi: 332.5,
    gustMax: 0,
    precipTotal: 217.2,
    tempMin: -5.6,
    dager: [97.5, 72.6, 38.6, 45.8, 43.2, 34.8, 0],
    beskrivelse: "Jevnt darlig vaer sa langt denne uka med snitt 55 EI per dag. Toppdag Man med 97.5 EI. Mye nedbor med totalt 217.2 mm. Bitende kulde ned til -5.6 grader C."
  },
  {
    navn: "VARDØ LUFTHAVN - DOMEN",
    kommune: "VARDØ",
    fylke: "Finnmark",
    totalEi: 323.1,
    gustMax: 31.2,
    precipTotal: 0,
    tempMin: 0,
    dager: [74.7, 65.2, 37.7, 36.3, 46.7, 62.5, 0],
    beskrivelse: "Jevnt darlig vaer sa langt denne uka med snitt 54 EI per dag. Toppdag Man med 74.7 EI. Kraftige vindkast opp til 31.2 m/s."
  },
  {
    navn: "JUVVASSHØE",
    kommune: "LOM",
    fylke: "Innlandet",
    totalEi: 322.2,
    gustMax: 29.7,
    precipTotal: 0,
    tempMin: -13.6,
    dager: [72.9, 63.8, 53.6, 42.5, 51.6, 37.8, 0],
    beskrivelse: "Jevnt darlig vaer sa langt denne uka med snitt 54 EI per dag. Toppdag Man med 72.9 EI. Kraftige vindkast opp til 29.7 m/s. Bitende kulde ned til -13.6 grader C."
  },
  {
    navn: "MEHAMN LUFTHAVN",
    kommune: "GAMVIK",
    fylke: "Finnmark",
    totalEi: 315.6,
    gustMax: 16.5,
    precipTotal: 14.0,
    tempMin: -0.4,
    dager: [61.3, 59.3, 48.1, 58.1, 44.1, 44.7, 0],
    beskrivelse: "Jevnt darlig vaer sa langt denne uka med snitt 53 EI per dag. Toppdag Man med 61.3 EI."
  },
  {
    navn: "SÆTERTINDEN VED TJELDSUNDET",
    kommune: "TJELDSUND",
    fylke: "Troms",
    totalEi: 315.3,
    gustMax: 38.3,
    precipTotal: 0,
    tempMin: -10.6,
    dager: [76.0, 50.2, 35.2, 42.2, 61.2, 50.5, 0],
    beskrivelse: "Jevnt darlig vaer sa langt denne uka med snitt 53 EI per dag. Toppdag Man med 76.0 EI. Kraftige vindkast opp til 38.3 m/s. Bitende kulde ned til -10.6 grader C."
  },
];

// ---- TRONSKIFTE ----

export const TRONSKIFTE = {
  aktiv: false,
  tittel: "FINNMARK LEDER!",
  beskrivelse: "Finnmark leder sammenlagt med 216.7 poeng - 15.4 poeng foran Nordland (201.3).",
  gammelLeder: "Finnmark",
  nyLeder: "Finnmark",
};

// ---- DAGENS LEDER ----

export const DAGENS_LEDER = {
  fylke: "Finnmark",
  ei: 34.7,
  temp: 0,
  nedbor: 0,
};

// ---- AKTUELL UKE / SIST FULLFORTE UKE ----

export const AKTUELL_UKE = {
  ukeId: "2026-W53",
  uke: "Uke 53",
  fraDato: "2026-12-28",
  tilDato: "2027-01-02",
  periode: "28.12 - 02.01.2027 (6 dager)",
  dagerRegistrert: 6,
  versteFylke: "Finnmark",
  versteFylkeScore: 216.7,
};

// ---- ARKIV (fullforte uker) ----

export interface ArkivUke {
  ukeId: string;
  uke: string;
  periode: string;
  versteFylke: string;
  versteFylkeScore: number;
  versteStasjon: string;
  versteStasjonKommune: string;
  versteStasjonFylke: string;
  versteStasjonScore: number;
  dominerendeVaertype: string;
  oppsummering: string;
  fylkerTotal: Record<string, number>;
  fylkerDagForDag: Record<string, number[]>;
  dagLabels: string[];
  toppStasjoner: {
    navn: string;
    kommune: string;
    fylke: string;
    totalEi: number;
    gustMax: number;
    tempMin: number;
    beskrivelse: string;
  }[];
}

export const ARKIV: ArkivUke[] = [
  {
    ukeId: "2026-W10",
    uke: "Uke 10",
    periode: "02.03 – 09.03.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 278.1,
    versteStasjon: "Hasvik-Sluskfjellet",
    versteStasjonKommune: "Hasvik",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 461.3,
    dominerendeVaertype: "Sterk vind og vedvarende kulde i nord, nedbør og sludd langs kysten",
    oppsummering: "Uke 10 ble preget av et kraftig lavtrykk som feide inn over Nord-Norge tidlig i uka, med ekstreme vindkast og store nedbørsmengder i Nordland og Møre og Romsdal tirsdag og onsdag. Finnmark tok likevel ukesseieren med vedvarende kulde (ned til -9°C) og sterk vind gjennom hele perioden, og endte på 278.1 poeng. Nordland (271.4) hadde sin verste dag onsdag med 45.0 EI, men klarte ikke å holde følge i helgen da lavtrykket trakk nordover. Vestland (247.1) ble hardt rammet tirsdag-onsdag med sludd og kraftige vindkast. Hasvik-Sluskfjellet i Finnmark ble ukens verste stasjon med 461.3 sammenlagt EI — jevnt over 57-79 poeng hver dag med vindkast opp til 43.2 m/s. Sørlige fylker slapp billigere unna, men Oslo overrasket med 30.4 EI søndag grunnet nedbør og milde temperaturer nær sluddpunktet.",
    fylkerTotal: { "Finnmark": 278.1, "Nordland": 271.4, "Vestland": 227.7, "Troms": 244.8, "Trøndelag": 218.2, "Møre og Romsdal": 216.6, "Innlandet": 220.6, "Rogaland": 202.9, "Agder": 186.3, "Telemark": 185.6, "Buskerud": 186.3, "Oslo": 173.4, "Akershus": 172.4, "Østfold": 168.7, "Vestfold": 153.2 },
    fylkerDagForDag: {
      "Finnmark": [33.0, 41.0, 36.0, 27.1, 37.2, 38.0, 33.2, 32.6],
      "Troms": [30.0, 35.0, 37.0, 25.3, 30.0, 29.0, 32.5, 26.0],
      "Nordland": [28.5, 42.0, 45.0, 23.2, 34.8, 32.8, 36.3, 28.8],
      "Trøndelag": [27.0, 36.0, 37.0, 18.9, 23.0, 26.4, 24.1, 25.8],
      "Møre og Romsdal": [29.0, 40.0, 39.0, 16.7, 21.9, 23.8, 22.5, 23.7],
      "Vestland": [32.0, 45.0, 42.0, 18.2, 20.1, 21.4, 26.9, 22.1],
      "Rogaland": [28.0, 38.0, 41.0, 17.3, 18.8, 18.1, 24.7, 17.0],
      "Agder": [22.0, 28.0, 28.0, 17.4, 22.4, 21.3, 25.7, 21.5],
      "Telemark": [21.0, 27.0, 29.0, 16.7, 21.4, 25.8, 25.2, 19.5],
      "Vestfold": [17.0, 21.0, 22.0, 16.2, 18.0, 20.0, 22.0, 17.0],
      "Buskerud": [20.0, 26.0, 28.0, 17.1, 22.4, 25.2, 25.1, 22.5],
      "Innlandet": [26.0, 34.0, 36.0, 19.1, 25.2, 27.8, 27.9, 24.6],
      "Akershus": [19.0, 24.0, 27.0, 16.3, 21.2, 22.0, 24.0, 18.9],
      "Østfold": [18.0, 23.0, 25.0, 15.9, 21.8, 22.0, 23.6, 19.4],
      "Oslo": [16.0, 20.0, 23.0, 13.1, 21.6, 29.5, 30.4, 19.8],
    },
    dagLabels: ["Man 02", "Tir 03", "Ons 04", "Tor 05", "Fre 06", "Lør 07", "Søn 08", "Søn 09"],
    toppStasjoner: [
      {
        navn: "Hasvik-Sluskfjellet",
        kommune: "Hasvik",
        fylke: "Finnmark",
        totalEi: 461.3,
        gustMax: 43.2,
        tempMin: -1.3,
        beskrivelse: "Ekstremt vær hele uken med snitt 57.7 EI per dag. Kraftige vindkast opp til 43.2 m/s."
      },
      {
        navn: "Båtsfjord-Straumsnesaksla",
        kommune: "Båtsfjord",
        fylke: "Finnmark",
        totalEi: 420.5,
        gustMax: 19.8,
        tempMin: -9.0,
        beskrivelse: "Bitende kulde ned til -9.0°C kombinert med sterk vind gjennom hele uken."
      },
      {
        navn: "Ånstadblåheia",
        kommune: "Sortland",
        fylke: "Nordland",
        totalEi: 395.2,
        gustMax: 32.5,
        tempMin: -2.1,
        beskrivelse: "Kraftige vindkast og kalde temperaturer, spesielt fredag med 75.2 EI."
      },
      {
        navn: "Narvik-Fagernesfjellet",
        kommune: "Narvik",
        fylke: "Nordland",
        totalEi: 380.1,
        gustMax: 29.1,
        tempMin: -3.5,
        beskrivelse: "Vedvarende sterk vind hele uken med topp søndag."
      },
      {
        navn: "E69 Nordkapp",
        kommune: "Nordkapp",
        fylke: "Finnmark",
        totalEi: 370.8,
        gustMax: 15.2,
        tempMin: -2.5,
        beskrivelse: "Mye nedbør og kulde, 69.5 EI søndag med 35.8mm nedbør."
      },
    ]
  },
  {
    ukeId: "2026-W11",
    uke: "Uke 11",
    periode: "09.03 - 15.03.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 69.4,
    versteStasjon: "ØRSTA - EITREFJELL",
    versteStasjonKommune: "ØRSTA",
    versteStasjonFylke: "Møre og Romsdal",
    versteStasjonScore: 129.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 11 ble preget av moderat vaer der Finnmark ledet med 69.4 poeng. Nordland (63.6) og Agder (61.7) fulgte paa de neste plassene. ØRSTA - EITREFJELL i Møre og Romsdal ble ukens verste stasjon med 129.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 69.4, "Troms": 54.5, "Nordland": 63.6, "Trøndelag": 51.2, "Møre og Romsdal": 54.0, "Vestland": 60.8, "Rogaland": 54.7, "Agder": 61.7, "Telemark": 50.8, "Vestfold": 0.0, "Buskerud": 46.7, "Innlandet": 57.3, "Akershus": 0.0, "Østfold": 50.4, "Oslo": 44.7 },
    fylkerDagForDag: {
      "Finnmark": [39.8, 29.6],
      "Troms": [28.7, 25.8],
      "Nordland": [32.9, 30.7],
      "Trøndelag": [26.5, 24.7],
      "Møre og Romsdal": [27.5, 26.5],
      "Vestland": [30.1, 30.7],
      "Rogaland": [25.7, 29.0],
      "Agder": [28.6, 33.1],
      "Telemark": [26.4, 24.4],
      "Vestfold": [0.0, 0.0],
      "Buskerud": [22.4, 24.3],
      "Innlandet": [29.0, 28.3],
      "Akershus": [0.0, 0.0],
      "Østfold": [24.2, 26.2],
      "Oslo": [23.1, 21.6],
    },
    dagLabels: ["Lør 14", "Søn 15"],
    toppStasjoner: [
      {
        navn: "ØRSTA - EITREFJELL",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 129.0,
        gustMax: 26.6,
        tempMin: -0.4,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Vindkast opp til 26.6 m/s."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 128.1,
        gustMax: 29.9,
        tempMin: -8.2,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Vindkast opp til 29.9 m/s. Kulde ned til -8.2C."
      },
      {
        navn: "KRÅKENES",
        kommune: "KINN",
        fylke: "Vestland",
        totalEi: 121.8,
        gustMax: 32.7,
        tempMin: 4.7,
        beskrivelse: "Ekstremt vaer hele uken med snitt 61 EI per dag. Vindkast opp til 32.7 m/s."
      },
      {
        navn: "ROALDSHORNET",
        kommune: "STRANDA",
        fylke: "Møre og Romsdal",
        totalEi: 118.6,
        gustMax: 26.5,
        tempMin: -3.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 59 EI per dag. Vindkast opp til 26.5 m/s."
      },
      {
        navn: "TROLLEDALSEGGA",
        kommune: "STAD",
        fylke: "Vestland",
        totalEi: 118.0,
        gustMax: 25.4,
        tempMin: -3.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 59 EI per dag. Vindkast opp til 25.4 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W12",
    uke: "Uke 12",
    periode: "16.03 - 22.03.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 271.3,
    versteStasjon: "FV705 LANGSVOLA",
    versteStasjonKommune: "TYDAL",
    versteStasjonFylke: "Trøndelag",
    versteStasjonScore: 3299.3,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 12 ble preget av ekstremt vaer i Nordland som tok ukesseieren med 271.3 poeng. Finnmark (253.7) og Troms (240.0) fulgte paa de neste plassene. FV705 LANGSVOLA i Trøndelag ble ukens verste stasjon med 3299.3 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 253.7, "Troms": 240.0, "Nordland": 271.3, "Trøndelag": 200.5, "Møre og Romsdal": 187.3, "Vestland": 180.8, "Rogaland": 160.5, "Agder": 171.7, "Telemark": 165.6, "Vestfold": 0.0, "Buskerud": 154.9, "Innlandet": 179.0, "Akershus": 0.0, "Østfold": 169.1, "Oslo": 176.7 },
    fylkerDagForDag: {
      "Finnmark": [31.1, 33.6, 37.6, 38.9, 37.4, 34.4, 40.7],
      "Troms": [28.1, 28.9, 33.1, 39.5, 35.9, 36.4, 38.1],
      "Nordland": [29.6, 33.8, 41.5, 42.4, 41.3, 42.4, 40.3],
      "Trøndelag": [22.5, 24.8, 25.9, 32.5, 30.7, 30.4, 33.7],
      "Møre og Romsdal": [24.5, 25.2, 29.2, 25.9, 25.2, 26.1, 31.2],
      "Vestland": [29.9, 27.3, 25.1, 24.1, 23.4, 22.2, 28.8],
      "Rogaland": [28.6, 26.8, 22.5, 19.1, 19.0, 20.4, 24.1],
      "Agder": [33.5, 28.2, 24.4, 21.7, 20.3, 21.0, 22.6],
      "Telemark": [30.1, 29.7, 25.0, 19.9, 19.4, 20.2, 21.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [28.6, 24.9, 21.7, 19.1, 19.0, 20.1, 21.5],
      "Innlandet": [32.1, 28.8, 26.2, 22.9, 21.3, 22.7, 25.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [28.9, 26.6, 26.6, 19.8, 20.3, 21.7, 25.2],
      "Oslo": [34.0, 30.8, 25.5, 23.2, 19.4, 20.6, 23.2],
    },
    dagLabels: ["Man 16", "Tir 17", "Ons 18", "Tor 19", "Fre 20", "Lør 21", "Søn 22"],
    toppStasjoner: [
      {
        navn: "FV705 LANGSVOLA",
        kommune: "TYDAL",
        fylke: "Trøndelag",
        totalEi: 3299.3,
        gustMax: 0,
        tempMin: -1.8,
        beskrivelse: "Ekstremt vaer hele uken med snitt 471 EI per dag. Totalt 6057.0 mm nedbor."
      },
      {
        navn: "NARVIK - FAGERNESFJELLET",
        kommune: "NARVIK",
        fylke: "Nordland",
        totalEi: 541.2,
        gustMax: 53.1,
        tempMin: -4.4,
        beskrivelse: "Ekstremt vaer hele uken med snitt 77 EI per dag. Vindkast opp til 53.1 m/s."
      },
      {
        navn: "E6 STØDI BRU",
        kommune: "SALTDAL",
        fylke: "Nordland",
        totalEi: 482.2,
        gustMax: 0,
        tempMin: -2.2,
        beskrivelse: "Ekstremt vaer hele uken med snitt 69 EI per dag. Totalt 221.2 mm nedbor."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 472.7,
        gustMax: 41.5,
        tempMin: -8.0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 68 EI per dag. Vindkast opp til 41.5 m/s. Kulde ned til -8.0C."
      },
      {
        navn: "E69 NORDKAPP",
        kommune: "NORDKAPP",
        fylke: "Finnmark",
        totalEi: 462.0,
        gustMax: 0,
        tempMin: -0.6,
        beskrivelse: "Ekstremt vaer hele uken med snitt 66 EI per dag. Totalt 203.9 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W13",
    uke: "Uke 13",
    periode: "23.03 - 29.03.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 249.5,
    versteStasjon: "FV705 LANGSVOLA",
    versteStasjonKommune: "TYDAL",
    versteStasjonFylke: "Trøndelag",
    versteStasjonScore: 734.5,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 13 ble preget av hardt vaer i Nordland som vant med 249.5 poeng. Finnmark (244.0) og Møre og Romsdal (226.8) fulgte paa de neste plassene. FV705 LANGSVOLA i Trøndelag ble ukens verste stasjon med 734.5 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 244.0, "Troms": 224.9, "Nordland": 249.5, "Trøndelag": 207.0, "Møre og Romsdal": 226.8, "Vestland": 221.9, "Rogaland": 197.6, "Agder": 206.7, "Telemark": 172.3, "Vestfold": 0.0, "Buskerud": 167.2, "Innlandet": 199.3, "Akershus": 0.0, "Østfold": 175.7, "Oslo": 190.7 },
    fylkerDagForDag: {
      "Finnmark": [37.0, 32.9, 29.8, 35.6, 38.4, 36.3, 34.0],
      "Troms": [36.5, 33.8, 29.0, 30.1, 36.3, 31.2, 28.0],
      "Nordland": [46.8, 39.3, 33.4, 31.6, 34.1, 31.2, 33.1],
      "Trøndelag": [40.7, 31.0, 22.9, 33.1, 28.8, 23.7, 26.8],
      "Møre og Romsdal": [35.7, 35.1, 32.8, 38.6, 29.1, 28.7, 26.8],
      "Vestland": [32.1, 34.6, 32.3, 32.1, 29.5, 31.5, 29.8],
      "Rogaland": [24.8, 27.6, 30.0, 31.7, 28.0, 27.1, 28.4],
      "Agder": [25.2, 30.5, 31.5, 26.7, 29.8, 30.3, 32.7],
      "Telemark": [22.2, 25.8, 28.0, 21.4, 25.0, 26.6, 23.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [21.9, 23.4, 26.0, 21.2, 26.3, 25.7, 22.7],
      "Innlandet": [27.7, 29.7, 26.2, 30.6, 28.8, 28.7, 27.6],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [21.4, 27.1, 30.4, 24.3, 23.8, 24.8, 23.9],
      "Oslo": [20.5, 27.4, 35.8, 21.2, 30.9, 33.6, 21.3],
    },
    dagLabels: ["Man 23", "Tir 24", "Ons 25", "Tor 26", "Fre 27", "Lør 28", "Søn 29"],
    toppStasjoner: [
      {
        navn: "FV705 LANGSVOLA",
        kommune: "TYDAL",
        fylke: "Trøndelag",
        totalEi: 734.5,
        gustMax: 0,
        tempMin: -3.3,
        beskrivelse: "Ekstremt vaer hele uken med snitt 105 EI per dag. Totalt 1020.7 mm nedbor."
      },
      {
        navn: "E6 STØDI BRU",
        kommune: "SALTDAL",
        fylke: "Nordland",
        totalEi: 473.8,
        gustMax: 0,
        tempMin: -5.0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 68 EI per dag. Totalt 375.0 mm nedbor."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 455.3,
        gustMax: 43.3,
        tempMin: -9.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 65 EI per dag. Vindkast opp til 43.3 m/s. Kulde ned til -9.9C."
      },
      {
        navn: "TROLLEDALSEGGA",
        kommune: "STAD",
        fylke: "Vestland",
        totalEi: 455.2,
        gustMax: 38.0,
        tempMin: -4.3,
        beskrivelse: "Ekstremt vaer hele uken med snitt 65 EI per dag. Vindkast opp til 38.0 m/s."
      },
      {
        navn: "ØRSTA - EITREFJELL",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 444.9,
        gustMax: 26.9,
        tempMin: -2.1,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Vindkast opp til 26.9 m/s. Totalt 104.7 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W14",
    uke: "Uke 14",
    periode: "30.03 - 05.04.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 246.3,
    versteStasjon: "E69 NORDKAPP",
    versteStasjonKommune: "NORDKAPP",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 496.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 14 ble preget av hardt vaer i Finnmark som vant med 246.3 poeng. Nordland (237.6) og Troms (220.3) fulgte paa de neste plassene. E69 NORDKAPP i Finnmark ble ukens verste stasjon med 496.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 246.3, "Troms": 220.3, "Nordland": 237.6, "Trøndelag": 188.9, "Møre og Romsdal": 208.1, "Vestland": 214.2, "Rogaland": 194.6, "Agder": 211.6, "Telemark": 185.5, "Vestfold": 0.0, "Buskerud": 188.5, "Innlandet": 207.5, "Akershus": 0.0, "Østfold": 184.8, "Oslo": 219.4 },
    fylkerDagForDag: {
      "Finnmark": [32.4, 31.2, 38.1, 41.1, 36.7, 32.1, 34.7],
      "Troms": [27.6, 28.6, 39.0, 39.1, 31.5, 27.5, 27.0],
      "Nordland": [30.4, 31.1, 44.3, 40.1, 30.5, 29.1, 32.1],
      "Trøndelag": [21.9, 23.9, 26.0, 31.0, 28.2, 26.9, 31.0],
      "Møre og Romsdal": [25.2, 27.3, 31.6, 32.3, 25.9, 33.6, 32.2],
      "Vestland": [31.4, 28.2, 28.0, 29.0, 29.6, 33.4, 34.6],
      "Rogaland": [29.5, 24.6, 23.3, 27.6, 27.8, 27.8, 34.0],
      "Agder": [32.3, 23.7, 20.3, 26.2, 32.8, 35.5, 40.8],
      "Telemark": [26.9, 20.4, 19.0, 27.4, 28.7, 31.8, 31.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [27.1, 20.8, 19.0, 27.4, 31.8, 31.7, 30.7],
      "Innlandet": [29.0, 25.5, 23.6, 28.0, 30.4, 35.1, 35.9],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [27.7, 22.4, 20.5, 25.7, 28.1, 30.6, 29.8],
      "Oslo": [35.4, 21.5, 19.4, 34.4, 35.3, 37.1, 36.3],
    },
    dagLabels: ["Man 30", "Tir 31", "Ons 01", "Tor 02", "Fre 03", "Lør 04", "Søn 05"],
    toppStasjoner: [
      {
        navn: "E69 NORDKAPP",
        kommune: "NORDKAPP",
        fylke: "Finnmark",
        totalEi: 496.0,
        gustMax: 0,
        tempMin: -2.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 71 EI per dag. Totalt 331.6 mm nedbor."
      },
      {
        navn: "E134 MIDTLÆGER",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 442.7,
        gustMax: 0,
        tempMin: -4.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 63 EI per dag. Totalt 361.0 mm nedbor."
      },
      {
        navn: "NARVIK - FAGERNESFJELLET",
        kommune: "NARVIK",
        fylke: "Nordland",
        totalEi: 434.7,
        gustMax: 46.9,
        tempMin: -5.3,
        beskrivelse: "Ekstremt vaer hele uken med snitt 62 EI per dag. Vindkast opp til 46.9 m/s. Kulde ned til -5.3C."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 421.3,
        gustMax: 36.4,
        tempMin: -12.2,
        beskrivelse: "Ekstremt vaer hele uken med snitt 60 EI per dag. Vindkast opp til 36.4 m/s. Kulde ned til -12.2C."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 415.2,
        gustMax: 40.6,
        tempMin: -4.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 59 EI per dag. Vindkast opp til 40.6 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W15",
    uke: "Uke 15",
    periode: "06.04 - 12.04.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 209.8,
    versteStasjon: "FOLGEFONNA SKISENTER TOPP",
    versteStasjonKommune: "ULLENSVANG",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 481.5,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 15 ble preget av hardt vaer i Finnmark som vant med 209.8 poeng. Agder (192.6) og Innlandet (184.0) fulgte paa de neste plassene. FOLGEFONNA SKISENTER TOPP i Vestland ble ukens verste stasjon med 481.5 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 209.8, "Troms": 169.6, "Nordland": 177.8, "Trøndelag": 176.8, "Møre og Romsdal": 166.4, "Vestland": 180.9, "Rogaland": 170.9, "Agder": 192.6, "Telemark": 156.6, "Vestfold": 0.0, "Buskerud": 147.6, "Innlandet": 184.0, "Akershus": 0.0, "Østfold": 139.9, "Oslo": 151.6 },
    fylkerDagForDag: {
      "Finnmark": [28.8, 29.6, 39.4, 34.1, 28.7, 23.6, 25.6],
      "Troms": [24.5, 25.6, 31.8, 25.1, 20.6, 20.5, 21.5],
      "Nordland": [24.6, 24.2, 30.2, 25.5, 24.0, 23.6, 25.7],
      "Trøndelag": [34.0, 25.6, 22.7, 21.0, 23.4, 23.9, 26.2],
      "Møre og Romsdal": [32.6, 24.7, 21.3, 20.9, 22.9, 21.0, 23.0],
      "Vestland": [31.7, 22.9, 23.6, 24.9, 27.0, 24.8, 26.0],
      "Rogaland": [27.2, 20.4, 21.2, 23.5, 25.2, 25.4, 28.0],
      "Agder": [32.3, 20.8, 20.9, 22.9, 30.8, 31.4, 33.5],
      "Telemark": [23.8, 19.2, 19.1, 19.3, 21.7, 26.0, 27.5],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [23.2, 19.3, 19.1, 18.8, 20.9, 20.5, 25.8],
      "Innlandet": [34.6, 24.1, 23.4, 24.1, 24.8, 24.8, 28.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [24.2, 18.6, 18.5, 17.8, 20.9, 19.7, 20.2],
      "Oslo": [24.7, 19.4, 19.1, 18.7, 19.8, 19.8, 30.1],
    },
    dagLabels: ["Man 06", "Tir 07", "Ons 08", "Tor 09", "Fre 10", "Lør 11", "Søn 12"],
    toppStasjoner: [
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 481.5,
        gustMax: 48.4,
        tempMin: -6.0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 69 EI per dag. Vindkast opp til 48.4 m/s. Kulde ned til -6.0C."
      },
      {
        navn: "RØLDALSFJELLET - ELVERSHEI",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 480.9,
        gustMax: 42.0,
        tempMin: -6.1,
        beskrivelse: "Ekstremt vaer hele uken med snitt 69 EI per dag. Vindkast opp til 42.0 m/s. Kulde ned til -6.1C."
      },
      {
        navn: "E134 MIDTLÆGER",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 457.8,
        gustMax: 0,
        tempMin: -3.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 65 EI per dag. Totalt 276.0 mm nedbor."
      },
      {
        navn: "TROLLHEIMEN - STORHORNET",
        kommune: "OPPDAL",
        fylke: "Trøndelag",
        totalEi: 438.6,
        gustMax: 40.1,
        tempMin: -7.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 63 EI per dag. Vindkast opp til 40.1 m/s. Kulde ned til -7.5C."
      },
      {
        navn: "SPØRTEGGBU",
        kommune: "LUSTER",
        fylke: "Vestland",
        totalEi: 438.6,
        gustMax: 37.2,
        tempMin: -7.4,
        beskrivelse: "Ekstremt vaer hele uken med snitt 63 EI per dag. Vindkast opp til 37.2 m/s. Kulde ned til -7.4C."
      },
    ]
  },
  {
    ukeId: "2026-W16",
    uke: "Uke 16",
    periode: "13.04 - 19.04.2026",
    versteFylke: "Agder",
    versteFylkeScore: 181.2,
    versteStasjon: "E134 MIDTLÆGER",
    versteStasjonKommune: "ULLENSVANG",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 550.6,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 16 ble preget av moderat vaer der Agder ledet med 181.2 poeng. Finnmark (180.9) og Oslo (168.7) fulgte paa de neste plassene. E134 MIDTLÆGER i Vestland ble ukens verste stasjon med 550.6 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 180.9, "Troms": 151.5, "Nordland": 157.5, "Trøndelag": 140.9, "Møre og Romsdal": 129.3, "Vestland": 155.5, "Rogaland": 152.7, "Agder": 181.2, "Telemark": 167.1, "Vestfold": 0.0, "Buskerud": 158.1, "Innlandet": 166.1, "Akershus": 0.0, "Østfold": 139.5, "Oslo": 168.7 },
    fylkerDagForDag: {
      "Finnmark": [24.9, 23.3, 24.1, 27.5, 27.0, 28.8, 25.3],
      "Troms": [22.0, 20.6, 22.4, 22.1, 22.2, 23.2, 19.0],
      "Nordland": [24.3, 23.1, 22.3, 21.8, 20.6, 23.6, 21.8],
      "Trøndelag": [22.4, 21.3, 20.7, 21.3, 17.1, 18.5, 19.6],
      "Møre og Romsdal": [20.5, 19.6, 19.1, 19.1, 16.8, 16.8, 17.4],
      "Vestland": [22.2, 24.5, 22.4, 21.8, 20.7, 21.8, 22.1],
      "Rogaland": [21.8, 21.5, 23.5, 24.2, 19.6, 21.5, 20.6],
      "Agder": [24.6, 34.2, 28.1, 23.3, 21.2, 25.6, 24.2],
      "Telemark": [22.8, 27.6, 26.5, 19.6, 18.1, 22.6, 29.9],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [23.2, 23.7, 23.8, 18.7, 17.1, 19.8, 31.8],
      "Innlandet": [26.7, 25.8, 25.2, 23.4, 20.0, 20.2, 24.8],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [21.8, 19.8, 21.5, 18.2, 16.6, 14.0, 27.6],
      "Oslo": [25.1, 19.7, 29.1, 19.4, 18.1, 18.0, 39.3],
    },
    dagLabels: ["Man 13", "Tir 14", "Ons 15", "Tor 16", "Fre 17", "Lør 18", "Søn 19"],
    toppStasjoner: [
      {
        navn: "E134 MIDTLÆGER",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 550.6,
        gustMax: 0,
        tempMin: -1.1,
        beskrivelse: "Ekstremt vaer hele uken med snitt 79 EI per dag. Totalt 428.0 mm nedbor."
      },
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 426.1,
        gustMax: 36.7,
        tempMin: -3.0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 61 EI per dag. Vindkast opp til 36.7 m/s."
      },
      {
        navn: "FV280 ENDERUD BRU",
        kommune: "KRØDSHERAD",
        fylke: "Buskerud",
        totalEi: 408.2,
        gustMax: 0,
        tempMin: 2.5,
        beskrivelse: "Jevnt daarlig vaer med snitt 58 EI per dag. Totalt 599.9 mm nedbor."
      },
      {
        navn: "RØLDALSFJELLET - ELVERSHEI",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 401.2,
        gustMax: 31.7,
        tempMin: -3.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 31.7 m/s."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 389.4,
        gustMax: 28.5,
        tempMin: -7.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 56 EI per dag. Vindkast opp til 28.5 m/s. Kulde ned til -7.3C."
      },
    ]
  },
  {
    ukeId: "2026-W17",
    uke: "Uke 17",
    periode: "20.04 - 26.04.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 270.0,
    versteStasjon: "FINNESVATNET",
    versteStasjonKommune: "VARDØ",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 401.2,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 17 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 270.0 poeng. Troms (225.6) og Nordland (216.0) fulgte paa de neste plassene. FINNESVATNET i Finnmark ble ukens verste stasjon med 401.2 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 270.0, "Troms": 225.6, "Nordland": 216.0, "Trøndelag": 187.9, "Møre og Romsdal": 174.1, "Vestland": 150.7, "Rogaland": 144.1, "Agder": 139.6, "Telemark": 132.1, "Vestfold": 0.0, "Buskerud": 132.7, "Innlandet": 164.5, "Akershus": 0.0, "Østfold": 126.7, "Oslo": 144.6 },
    fylkerDagForDag: {
      "Finnmark": [28.3, 36.3, 46.8, 47.9, 43.1, 31.2, 36.4],
      "Troms": [23.4, 31.2, 30.4, 33.8, 36.5, 34.3, 36.0],
      "Nordland": [20.5, 27.3, 29.3, 29.6, 32.0, 39.1, 38.2],
      "Trøndelag": [17.6, 19.3, 25.0, 27.4, 28.0, 34.8, 35.8],
      "Møre og Romsdal": [17.2, 17.7, 21.0, 25.3, 28.2, 34.6, 30.1],
      "Vestland": [19.7, 18.2, 19.3, 20.2, 21.8, 28.2, 23.3],
      "Rogaland": [19.0, 17.6, 19.3, 20.8, 20.9, 25.2, 21.3],
      "Agder": [25.2, 18.5, 18.1, 17.7, 17.3, 22.0, 20.8],
      "Telemark": [25.0, 17.7, 16.4, 16.5, 15.9, 20.3, 20.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [23.5, 17.6, 16.6, 16.7, 16.9, 21.0, 20.4],
      "Innlandet": [22.3, 19.6, 21.7, 22.4, 21.5, 28.4, 28.6],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [23.6, 16.3, 15.2, 15.9, 15.7, 19.3, 20.7],
      "Oslo": [30.2, 19.4, 18.1, 18.6, 17.8, 20.6, 19.9],
    },
    dagLabels: ["Man 20", "Tir 21", "Ons 22", "Tor 23", "Fre 24", "Lør 25", "Søn 26"],
    toppStasjoner: [
      {
        navn: "FINNESVATNET",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 401.2,
        gustMax: 26.3,
        tempMin: -2.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 26.3 m/s."
      },
      {
        navn: "REINHAUGEN",
        kommune: "NESSEBY",
        fylke: "Finnmark",
        totalEi: 397.6,
        gustMax: 27.3,
        tempMin: -6.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 27.3 m/s. Kulde ned til -6.8C."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 397.5,
        gustMax: 40.9,
        tempMin: -4.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 40.9 m/s."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 397.4,
        gustMax: 29.6,
        tempMin: -7.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 29.6 m/s. Kulde ned til -7.6C."
      },
      {
        navn: "ARNØYA - TROLLTINDEN",
        kommune: "SKJERVØY",
        fylke: "Troms",
        totalEi: 396.7,
        gustMax: 28.3,
        tempMin: -7.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 28.3 m/s. Kulde ned til -7.4C."
      },
    ]
  },
  {
    ukeId: "2026-W18",
    uke: "Uke 18",
    periode: "27.04 - 03.05.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 245.0,
    versteStasjon: "FV705 LANGSVOLA",
    versteStasjonKommune: "TYDAL",
    versteStasjonFylke: "Trøndelag",
    versteStasjonScore: 1788.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 18 ble preget av hardt vaer i Finnmark som vant med 245.0 poeng. Nordland (233.0) og Troms (228.4) fulgte paa de neste plassene. FV705 LANGSVOLA i Trøndelag ble ukens verste stasjon med 1788.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 245.0, "Troms": 228.4, "Nordland": 233.0, "Trøndelag": 174.2, "Møre og Romsdal": 152.7, "Vestland": 134.3, "Rogaland": 124.5, "Agder": 124.7, "Telemark": 121.4, "Vestfold": 0.0, "Buskerud": 115.3, "Innlandet": 133.8, "Akershus": 0.0, "Østfold": 119.1, "Oslo": 136.8 },
    fylkerDagForDag: {
      "Finnmark": [42.6, 37.3, 30.2, 29.6, 27.8, 35.9, 41.6],
      "Troms": [34.7, 30.9, 31.4, 28.5, 28.7, 37.3, 36.9],
      "Nordland": [34.8, 26.8, 32.3, 32.6, 32.2, 37.9, 36.4],
      "Trøndelag": [27.9, 22.3, 24.3, 19.7, 19.0, 24.7, 36.3],
      "Møre og Romsdal": [22.8, 20.1, 21.9, 18.6, 20.3, 24.7, 24.3],
      "Vestland": [20.3, 18.8, 17.6, 17.3, 18.3, 20.5, 21.5],
      "Rogaland": [18.8, 17.9, 17.1, 16.8, 17.2, 16.9, 19.8],
      "Agder": [20.2, 19.3, 17.3, 15.4, 16.4, 17.0, 19.1],
      "Telemark": [18.9, 18.3, 17.0, 15.1, 15.6, 17.3, 19.2],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [18.9, 17.8, 16.2, 15.8, 14.4, 15.4, 16.8],
      "Innlandet": [23.9, 21.1, 18.2, 15.8, 16.7, 17.2, 20.9],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [19.3, 17.9, 17.1, 15.7, 16.0, 15.5, 17.6],
      "Oslo": [19.3, 18.8, 18.1, 17.6, 17.3, 25.4, 20.3],
    },
    dagLabels: ["Man 27", "Tir 28", "Ons 29", "Tor 30", "Fre 01", "Lør 02", "Søn 03"],
    toppStasjoner: [
      {
        navn: "FV705 LANGSVOLA",
        kommune: "TYDAL",
        fylke: "Trøndelag",
        totalEi: 1788.0,
        gustMax: 0,
        tempMin: -2.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 255 EI per dag. Totalt 3190.0 mm nedbor."
      },
      {
        navn: "NARVIK - FAGERNESFJELLET",
        kommune: "NARVIK",
        fylke: "Nordland",
        totalEi: 413.7,
        gustMax: 52.9,
        tempMin: -5.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 59 EI per dag. Vindkast opp til 52.9 m/s. Kulde ned til -5.9C."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 402.3,
        gustMax: 37.5,
        tempMin: -6.1,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 37.5 m/s. Kulde ned til -6.1C."
      },
      {
        navn: "E69 NORDKAPP",
        kommune: "NORDKAPP",
        fylke: "Finnmark",
        totalEi: 383.9,
        gustMax: 0,
        tempMin: -2.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 55 EI per dag. Totalt 151.9 mm nedbor."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 382.4,
        gustMax: 42.2,
        tempMin: -2.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 55 EI per dag. Vindkast opp til 42.2 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W19",
    uke: "Uke 19",
    periode: "04.05 - 10.05.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 204.5,
    versteStasjon: "FV705 LANGSVOLA",
    versteStasjonKommune: "TYDAL",
    versteStasjonFylke: "Trøndelag",
    versteStasjonScore: 1753.1,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 19 ble preget av hardt vaer i Nordland som vant med 204.5 poeng. Møre og Romsdal (193.9) og Trøndelag (193.4) fulgte paa de neste plassene. FV705 LANGSVOLA i Trøndelag ble ukens verste stasjon med 1753.1 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 192.0, "Troms": 171.9, "Nordland": 204.5, "Trøndelag": 193.4, "Møre og Romsdal": 193.9, "Vestland": 177.7, "Rogaland": 143.1, "Agder": 141.4, "Telemark": 134.4, "Vestfold": 0.0, "Buskerud": 137.1, "Innlandet": 163.3, "Akershus": 0.0, "Østfold": 125.1, "Oslo": 153.9 },
    fylkerDagForDag: {
      "Finnmark": [29.1, 29.8, 28.5, 25.9, 24.7, 28.3, 25.7],
      "Troms": [28.0, 25.4, 25.0, 24.5, 24.4, 24.1, 20.5],
      "Nordland": [33.3, 33.1, 30.4, 29.3, 26.7, 23.8, 27.9],
      "Trøndelag": [42.9, 32.3, 29.2, 24.6, 20.9, 18.9, 24.6],
      "Møre og Romsdal": [33.7, 34.3, 28.4, 24.4, 20.2, 24.5, 28.4],
      "Vestland": [27.4, 29.4, 26.8, 22.6, 20.7, 24.4, 26.4],
      "Rogaland": [21.4, 22.4, 21.0, 18.2, 18.6, 19.0, 22.5],
      "Agder": [21.3, 21.5, 20.6, 19.2, 18.7, 17.1, 23.0],
      "Telemark": [18.4, 19.3, 19.9, 18.4, 18.2, 17.3, 22.9],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [18.4, 21.8, 19.6, 19.1, 17.6, 18.2, 22.4],
      "Innlandet": [23.8, 26.7, 24.8, 22.3, 21.4, 20.1, 24.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [19.0, 18.8, 18.7, 17.3, 16.6, 16.1, 18.6],
      "Oslo": [19.3, 27.1, 19.8, 18.7, 18.9, 19.3, 30.8],
    },
    dagLabels: ["Man 04", "Tir 05", "Ons 06", "Tor 07", "Fre 08", "Lør 09", "Søn 10"],
    toppStasjoner: [
      {
        navn: "FV705 LANGSVOLA",
        kommune: "TYDAL",
        fylke: "Trøndelag",
        totalEi: 1753.1,
        gustMax: 0,
        tempMin: -2.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 250 EI per dag. Totalt 3110.3 mm nedbor."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 362.0,
        gustMax: 26.3,
        tempMin: -10.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 26.3 m/s. Kulde ned til -10.8C."
      },
      {
        navn: "TROLLEDALSEGGA",
        kommune: "STAD",
        fylke: "Vestland",
        totalEi: 343.4,
        gustMax: 23.0,
        tempMin: -5.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Kulde ned til -5.7C."
      },
      {
        navn: "GJEMNES - REINSFJELLET",
        kommune: "GJEMNES",
        fylke: "Møre og Romsdal",
        totalEi: 328.0,
        gustMax: 26.7,
        tempMin: -5.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 47 EI per dag. Vindkast opp til 26.7 m/s. Kulde ned til -5.2C."
      },
      {
        navn: "JUVFLYE - KLIMAPARK 2469",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 326.8,
        gustMax: 26.3,
        tempMin: -10.5,
        beskrivelse: "Jevnt daarlig vaer med snitt 47 EI per dag. Vindkast opp til 26.3 m/s. Kulde ned til -10.5C."
      },
    ]
  },
  {
    ukeId: "2026-W20",
    uke: "Uke 20",
    periode: "11.05 - 17.05.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 204.4,
    versteStasjon: "RØLDALSFJELLET - ELVERSHEI",
    versteStasjonKommune: "ULLENSVANG",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 315.8,
    dominerendeVaertype: "Sterk vind, mye nedbor, temperaturer naer frysepunktet",
    oppsummering: "Uke 20 ble preget av hardt vaer i Oslo som vant med 204.4 poeng. Finnmark (179.7) og Innlandet (174.7) fulgte paa de neste plassene. RØLDALSFJELLET - ELVERSHEI i Vestland ble ukens verste stasjon med 315.8 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 179.7, "Troms": 154.0, "Nordland": 166.8, "Trøndelag": 148.8, "Møre og Romsdal": 144.5, "Vestland": 146.7, "Rogaland": 143.7, "Agder": 172.1, "Telemark": 162.3, "Vestfold": 0.0, "Buskerud": 161.3, "Innlandet": 174.7, "Akershus": 0.0, "Østfold": 147.9, "Oslo": 204.4 },
    fylkerDagForDag: {
      "Finnmark": [22.7, 24.7, 33.2, 28.6, 30.2, 18.7, 21.6],
      "Troms": [21.7, 21.5, 23.9, 24.1, 24.7, 18.3, 19.8],
      "Nordland": [24.1, 28.7, 22.8, 25.1, 26.5, 19.3, 20.3],
      "Trøndelag": [22.5, 21.3, 18.7, 25.5, 23.1, 18.9, 18.8],
      "Møre og Romsdal": [23.5, 20.2, 18.2, 26.0, 21.2, 16.9, 18.5],
      "Vestland": [25.4, 20.2, 20.6, 21.5, 22.3, 17.8, 18.9],
      "Rogaland": [24.6, 19.9, 21.7, 20.7, 19.2, 17.5, 20.1],
      "Agder": [21.6, 20.8, 19.7, 24.4, 33.3, 29.7, 22.6],
      "Telemark": [20.9, 19.0, 19.8, 26.2, 30.0, 24.6, 21.8],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [20.5, 21.1, 19.4, 27.1, 26.7, 24.7, 21.8],
      "Innlandet": [26.4, 22.0, 20.7, 29.1, 27.3, 26.3, 22.9],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [21.6, 16.4, 18.0, 25.9, 24.5, 20.2, 21.3],
      "Oslo": [20.0, 29.5, 22.5, 34.9, 33.4, 33.1, 31.0],
    },
    dagLabels: ["Man 11", "Tir 12", "Ons 13", "Tor 14", "Fre 15", "Lør 16", "Søn 17"],
    toppStasjoner: [
      {
        navn: "RØLDALSFJELLET - ELVERSHEI",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 315.8,
        gustMax: 28.5,
        tempMin: -5.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 45 EI per dag. Vindkast opp til 28.5 m/s. Kulde ned til -5.4C."
      },
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 314.1,
        gustMax: 28.8,
        tempMin: -5.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 45 EI per dag. Vindkast opp til 28.8 m/s. Kulde ned til -5.6C."
      },
      {
        navn: "HONNEGRASNUTEN",
        kommune: "VINJE",
        fylke: "Telemark",
        totalEi: 308.9,
        gustMax: 27.0,
        tempMin: -4.5,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Vindkast opp til 27.0 m/s."
      },
      {
        navn: "MIDTSTOVA",
        kommune: "ULVIK",
        fylke: "Vestland",
        totalEi: 307.0,
        gustMax: 24.1,
        tempMin: -4.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag."
      },
      {
        navn: "FV55 HERVAVATN",
        kommune: "LUSTER",
        fylke: "Vestland",
        totalEi: 301.0,
        gustMax: 0,
        tempMin: -4.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Totalt 20.5 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W21",
    uke: "Uke 21",
    periode: "18.05 - 24.05.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 149.0,
    versteStasjon: "FOLGEFONNA SKISENTER TOPP",
    versteStasjonKommune: "ULLENSVANG",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 363.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 21 ble preget av moderat vaer der Finnmark ledet med 149.0 poeng. Vestland (147.1) og Oslo (146.3) fulgte paa de neste plassene. FOLGEFONNA SKISENTER TOPP i Vestland ble ukens verste stasjon med 363.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 149.0, "Troms": 130.5, "Nordland": 143.3, "Trøndelag": 115.5, "Møre og Romsdal": 128.6, "Vestland": 147.1, "Rogaland": 130.3, "Agder": 140.3, "Telemark": 119.9, "Vestfold": 0.0, "Buskerud": 110.1, "Innlandet": 121.3, "Akershus": 0.0, "Østfold": 101.6, "Oslo": 146.3 },
    fylkerDagForDag: {
      "Finnmark": [22.4, 21.7, 21.0, 23.3, 19.2, 18.2, 23.2],
      "Troms": [20.6, 19.7, 16.8, 17.9, 17.8, 17.2, 20.5],
      "Nordland": [22.1, 19.8, 16.0, 15.8, 18.4, 22.0, 29.2],
      "Trøndelag": [17.9, 14.2, 12.7, 13.6, 14.6, 19.0, 23.5],
      "Møre og Romsdal": [17.4, 15.4, 14.1, 15.9, 18.2, 22.5, 25.1],
      "Vestland": [21.1, 19.7, 18.4, 19.3, 19.0, 26.3, 23.3],
      "Rogaland": [21.3, 23.1, 18.0, 18.4, 15.7, 19.1, 14.7],
      "Agder": [26.7, 22.2, 20.9, 21.3, 14.9, 17.9, 16.4],
      "Telemark": [21.0, 17.0, 14.9, 20.9, 14.7, 17.3, 14.1],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [16.4, 14.7, 13.7, 19.7, 14.7, 17.5, 13.4],
      "Innlandet": [19.6, 16.7, 15.4, 17.1, 16.5, 16.9, 19.1],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [16.3, 12.1, 12.3, 18.6, 15.1, 14.1, 13.1],
      "Oslo": [19.0, 19.1, 17.1, 29.0, 17.7, 26.7, 17.7],
    },
    dagLabels: ["Man 18", "Tir 19", "Ons 20", "Tor 21", "Fre 22", "Lør 23", "Søn 24"],
    toppStasjoner: [
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 363.0,
        gustMax: 33.0,
        tempMin: 0.5,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 33.0 m/s."
      },
      {
        navn: "RØLDALSFJELLET - ELVERSHEI",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 346.4,
        gustMax: 27.0,
        tempMin: -0.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Vindkast opp til 27.0 m/s."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 332.6,
        gustMax: 20.2,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Totalt 52.2 mm nedbor."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 332.2,
        gustMax: 30.1,
        tempMin: -1.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 47 EI per dag. Vindkast opp til 30.1 m/s."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 319.7,
        gustMax: 22.3,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag."
      },
    ]
  },
  {
    ukeId: "2026-W22",
    uke: "Uke 22",
    periode: "25.05 - 31.05.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 180.0,
    versteStasjon: "JUVVASSHØE",
    versteStasjonKommune: "LOM",
    versteStasjonFylke: "Innlandet",
    versteStasjonScore: 343.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 22 ble preget av moderat vaer der Finnmark ledet med 180.0 poeng. Nordland (179.7) og Troms (156.1) fulgte paa de neste plassene. JUVVASSHØE i Innlandet ble ukens verste stasjon med 343.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 180.0, "Troms": 156.1, "Nordland": 179.7, "Trøndelag": 154.5, "Møre og Romsdal": 148.5, "Vestland": 140.3, "Rogaland": 115.3, "Agder": 108.4, "Telemark": 97.0, "Vestfold": 0.0, "Buskerud": 98.6, "Innlandet": 121.2, "Akershus": 0.0, "Østfold": 88.5, "Oslo": 129.1 },
    fylkerDagForDag: {
      "Finnmark": [25.2, 25.2, 27.3, 29.3, 26.3, 24.8, 21.9],
      "Troms": [24.4, 20.0, 20.5, 23.0, 24.4, 23.3, 20.5],
      "Nordland": [29.5, 26.9, 25.6, 26.8, 25.7, 24.4, 20.8],
      "Trøndelag": [22.4, 28.2, 28.3, 23.1, 19.4, 17.6, 15.5],
      "Møre og Romsdal": [23.8, 29.9, 25.8, 21.7, 16.9, 15.3, 15.1],
      "Vestland": [25.3, 25.3, 22.1, 18.1, 16.0, 18.1, 15.4],
      "Rogaland": [15.1, 17.7, 18.6, 14.9, 15.3, 17.3, 16.4],
      "Agder": [14.9, 17.0, 16.9, 15.4, 14.5, 15.0, 14.7],
      "Telemark": [13.2, 14.3, 14.8, 14.2, 14.0, 14.3, 12.2],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [13.2, 14.9, 14.9, 14.1, 13.5, 12.8, 15.2],
      "Innlandet": [17.2, 21.6, 21.4, 18.5, 14.5, 13.7, 14.3],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [10.9, 13.5, 14.2, 13.5, 13.4, 10.0, 13.0],
      "Oslo": [16.6, 17.4, 17.5, 17.5, 17.5, 18.0, 24.6],
    },
    dagLabels: ["Man 25", "Tir 26", "Ons 27", "Tor 28", "Fre 29", "Lør 30", "Søn 31"],
    toppStasjoner: [
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 343.0,
        gustMax: 28.9,
        tempMin: -3.5,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Vindkast opp til 28.9 m/s."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 317.0,
        gustMax: 17.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 45 EI per dag. Totalt 34.0 mm nedbor."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 316.7,
        gustMax: 27.8,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 45 EI per dag. Vindkast opp til 27.8 m/s."
      },
      {
        navn: "JUVFLYE - KLIMAPARK 2469",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 306.2,
        gustMax: 33.8,
        tempMin: -3.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Vindkast opp til 33.8 m/s."
      },
      {
        navn: "HONNEGRASNUTEN",
        kommune: "VINJE",
        fylke: "Telemark",
        totalEi: 299.3,
        gustMax: 28.2,
        tempMin: 1.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Vindkast opp til 28.2 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W23",
    uke: "Uke 23",
    periode: "01.06 - 07.06.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 192.8,
    versteStasjon: "FOLGEFONNA SKISENTER TOPP",
    versteStasjonKommune: "ULLENSVANG",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 307.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, temperaturer naer frysepunktet",
    oppsummering: "Uke 23 ble preget av moderat vaer der Oslo ledet med 192.8 poeng. Agder (140.9) og Telemark (132.6) fulgte paa de neste plassene. FOLGEFONNA SKISENTER TOPP i Vestland ble ukens verste stasjon med 307.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 126.5, "Troms": 107.1, "Nordland": 127.9, "Trøndelag": 103.9, "Møre og Romsdal": 114.6, "Vestland": 126.0, "Rogaland": 124.7, "Agder": 140.9, "Telemark": 132.6, "Vestfold": 0.0, "Buskerud": 128.1, "Innlandet": 128.3, "Akershus": 0.0, "Østfold": 119.8, "Oslo": 192.8 },
    fylkerDagForDag: {
      "Finnmark": [20.5, 18.8, 19.9, 17.6, 16.6, 15.5, 17.6],
      "Troms": [18.8, 17.3, 15.9, 12.5, 13.9, 14.6, 14.1],
      "Nordland": [18.4, 17.5, 18.4, 16.9, 17.3, 19.9, 19.5],
      "Trøndelag": [13.8, 15.4, 12.7, 14.2, 15.5, 15.7, 16.6],
      "Møre og Romsdal": [17.6, 17.5, 17.3, 14.7, 16.7, 15.3, 15.5],
      "Vestland": [19.6, 18.1, 19.5, 19.3, 19.7, 16.3, 13.5],
      "Rogaland": [19.0, 18.5, 17.7, 21.3, 19.4, 15.7, 13.1],
      "Agder": [19.4, 18.4, 21.7, 26.3, 23.7, 17.4, 14.0],
      "Telemark": [20.8, 18.7, 18.5, 23.2, 22.7, 15.0, 13.7],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [18.8, 17.7, 17.9, 23.0, 22.6, 15.3, 12.8],
      "Innlandet": [16.8, 17.1, 16.9, 23.3, 22.0, 17.0, 15.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [17.7, 16.2, 14.9, 21.1, 22.4, 15.2, 12.3],
      "Oslo": [29.2, 29.3, 28.8, 32.7, 36.3, 19.5, 17.0],
    },
    dagLabels: ["Man 01", "Tir 02", "Ons 03", "Tor 04", "Fre 05", "Lør 06", "Søn 07"],
    toppStasjoner: [
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 307.0,
        gustMax: 34.9,
        tempMin: 2.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Vindkast opp til 34.9 m/s."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 302.4,
        gustMax: 14.0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 301.3,
        gustMax: 28.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Vindkast opp til 28.4 m/s."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 283.1,
        gustMax: 30.6,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 40 EI per dag. Vindkast opp til 30.6 m/s."
      },
      {
        navn: "TONSTAD - NETTFED",
        kommune: "SIRDAL",
        fylke: "Agder",
        totalEi: 273.7,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Varierende forhold med snitt 39 EI per dag. Totalt 57.2 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W24",
    uke: "Uke 24",
    periode: "08.06 - 14.06.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 198.4,
    versteStasjon: "SKARDSBØFJELLET",
    versteStasjonKommune: "SOGNDAL",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 332.8,
    dominerendeVaertype: "Sterk vind, mye nedbor, temperaturer naer frysepunktet",
    oppsummering: "Uke 24 ble preget av moderat vaer der Oslo ledet med 198.4 poeng. Agder (153.5) og Telemark (151.4) fulgte paa de neste plassene. SKARDSBØFJELLET i Vestland ble ukens verste stasjon med 332.8 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 142.1, "Troms": 118.1, "Nordland": 130.4, "Trøndelag": 118.5, "Møre og Romsdal": 128.2, "Vestland": 144.8, "Rogaland": 146.7, "Agder": 153.5, "Telemark": 151.4, "Vestfold": 0.0, "Buskerud": 138.4, "Innlandet": 138.6, "Akershus": 0.0, "Østfold": 118.2, "Oslo": 198.4 },
    fylkerDagForDag: {
      "Finnmark": [19.1, 15.3, 15.3, 21.1, 18.7, 26.5, 26.1],
      "Troms": [16.7, 12.5, 10.6, 18.7, 17.0, 22.0, 20.6],
      "Nordland": [21.1, 15.6, 15.7, 23.6, 18.1, 17.5, 18.8],
      "Trøndelag": [14.8, 12.6, 20.9, 20.7, 16.8, 13.9, 18.8],
      "Møre og Romsdal": [15.0, 16.6, 23.6, 20.2, 15.6, 17.6, 19.6],
      "Vestland": [17.6, 22.9, 25.0, 22.2, 20.4, 19.1, 17.6],
      "Rogaland": [19.0, 27.3, 22.5, 20.6, 20.8, 19.3, 17.2],
      "Agder": [17.0, 31.1, 22.7, 19.9, 22.5, 22.1, 18.2],
      "Telemark": [15.9, 27.8, 22.8, 19.5, 20.8, 24.5, 20.1],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [12.2, 21.8, 21.9, 18.3, 18.8, 25.4, 20.0],
      "Innlandet": [14.4, 20.8, 22.4, 18.6, 18.1, 21.9, 22.4],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [14.3, 20.8, 19.1, 15.3, 15.4, 17.0, 16.3],
      "Oslo": [17.4, 30.0, 30.9, 27.8, 27.3, 35.9, 29.1],
    },
    dagLabels: ["Man 08", "Tir 09", "Ons 10", "Tor 11", "Fre 12", "Lør 13", "Søn 14"],
    toppStasjoner: [
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 332.8,
        gustMax: 14.2,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Totalt 37.2 mm nedbor."
      },
      {
        navn: "HUNDSEID I VIKEDAL",
        kommune: "VINDAFJORD",
        fylke: "Rogaland",
        totalEi: 307.8,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Totalt 125.7 mm nedbor."
      },
      {
        navn: "SØYLAND I GJESDAL",
        kommune: "GJESDAL",
        fylke: "Rogaland",
        totalEi: 305.4,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Totalt 120.7 mm nedbor."
      },
      {
        navn: "ULLANDHAUG",
        kommune: "SOLA",
        fylke: "Rogaland",
        totalEi: 302.1,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Totalt 114.2 mm nedbor."
      },
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 296.5,
        gustMax: 24.5,
        tempMin: 0.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag."
      },
    ]
  },
  {
    ukeId: "2026-W25",
    uke: "Uke 25",
    periode: "15.06 - 21.06.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 175.7,
    versteStasjon: "GAMANJUNNI",
    versteStasjonKommune: "KÅFJORD",
    versteStasjonFylke: "Troms",
    versteStasjonScore: 396.4,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 25 ble preget av moderat vaer der Finnmark ledet med 175.7 poeng. Oslo (151.4) og Nordland (141.9) fulgte paa de neste plassene. GAMANJUNNI i Troms ble ukens verste stasjon med 396.4 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 175.7, "Troms": 135.6, "Nordland": 141.9, "Trøndelag": 119.8, "Møre og Romsdal": 137.2, "Vestland": 124.1, "Rogaland": 110.4, "Agder": 101.8, "Telemark": 100.3, "Vestfold": 0.0, "Buskerud": 101.1, "Innlandet": 108.5, "Akershus": 0.0, "Østfold": 95.9, "Oslo": 151.4 },
    fylkerDagForDag: {
      "Finnmark": [32.1, 22.7, 27.4, 28.7, 20.0, 20.4, 24.4],
      "Troms": [20.5, 18.2, 20.6, 20.5, 16.8, 19.3, 19.7],
      "Nordland": [16.7, 17.4, 18.9, 18.9, 18.3, 24.0, 27.7],
      "Trøndelag": [19.2, 17.7, 15.1, 15.8, 15.2, 14.8, 22.0],
      "Møre og Romsdal": [20.1, 17.7, 15.6, 19.0, 18.0, 22.1, 24.7],
      "Vestland": [15.5, 14.3, 14.1, 18.2, 18.9, 22.7, 20.4],
      "Rogaland": [16.0, 16.1, 14.7, 16.2, 17.1, 15.4, 14.9],
      "Agder": [15.4, 14.2, 15.9, 17.2, 12.6, 11.9, 14.6],
      "Telemark": [15.7, 12.8, 15.6, 17.0, 15.7, 11.7, 11.8],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [15.0, 12.5, 14.9, 14.7, 15.5, 14.0, 14.5],
      "Innlandet": [18.9, 16.0, 13.9, 13.3, 14.6, 15.1, 16.7],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [18.0, 11.9, 13.5, 15.5, 13.7, 12.1, 11.2],
      "Oslo": [26.6, 16.8, 23.6, 23.3, 26.6, 17.3, 17.2],
    },
    dagLabels: ["Man 15", "Tir 16", "Ons 17", "Tor 18", "Fre 19", "Lør 20", "Søn 21"],
    toppStasjoner: [
      {
        navn: "GAMANJUNNI",
        kommune: "KÅFJORD",
        fylke: "Troms",
        totalEi: 396.4,
        gustMax: 17.8,
        tempMin: -0.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Totalt 270.7 mm nedbor."
      },
      {
        navn: "KRÅKENES",
        kommune: "KINN",
        fylke: "Vestland",
        totalEi: 298.2,
        gustMax: 28.9,
        tempMin: 9.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Vindkast opp til 28.9 m/s."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 297.9,
        gustMax: 19.2,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 297.5,
        gustMax: 24.7,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 296.3,
        gustMax: 16.6,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag. Totalt 31.0 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W26",
    uke: "Uke 26",
    periode: "22.06 - 28.06.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 163.7,
    versteStasjon: "SKARDSBØFJELLET",
    versteStasjonKommune: "SOGNDAL",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 296.1,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 26 ble preget av moderat vaer der Nordland ledet med 163.7 poeng. Finnmark (146.0) og Møre og Romsdal (139.5) fulgte paa de neste plassene. SKARDSBØFJELLET i Vestland ble ukens verste stasjon med 296.1 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 146.0, "Troms": 131.6, "Nordland": 163.7, "Trøndelag": 123.4, "Møre og Romsdal": 139.5, "Vestland": 119.6, "Rogaland": 87.6, "Agder": 75.6, "Telemark": 77.7, "Vestfold": 0.0, "Buskerud": 80.3, "Innlandet": 95.7, "Akershus": 0.0, "Østfold": 66.4, "Oslo": 111.4 },
    fylkerDagForDag: {
      "Finnmark": [20.3, 21.2, 20.8, 18.8, 17.3, 25.2, 22.4],
      "Troms": [20.5, 20.3, 17.4, 16.3, 17.3, 22.4, 17.4],
      "Nordland": [33.0, 24.8, 19.9, 21.5, 22.8, 24.4, 17.3],
      "Trøndelag": [23.4, 18.0, 18.2, 18.8, 17.6, 15.4, 12.0],
      "Møre og Romsdal": [22.9, 21.2, 22.8, 20.1, 21.4, 17.2, 13.9],
      "Vestland": [18.0, 18.7, 20.3, 16.7, 18.9, 14.7, 12.3],
      "Rogaland": [14.2, 13.4, 15.0, 11.6, 12.8, 11.2, 9.4],
      "Agder": [13.6, 12.6, 11.5, 10.6, 9.1, 9.7, 8.5],
      "Telemark": [11.9, 12.3, 12.8, 10.3, 9.8, 12.1, 8.5],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [12.4, 12.0, 14.0, 10.7, 10.9, 11.8, 8.5],
      "Innlandet": [15.3, 14.5, 17.1, 13.1, 14.3, 12.6, 8.8],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [9.9, 11.9, 13.1, 8.0, 9.3, 7.7, 6.5],
      "Oslo": [16.2, 16.1, 17.6, 15.4, 15.1, 16.2, 14.8],
    },
    dagLabels: ["Man 22", "Tir 23", "Ons 24", "Tor 25", "Fre 26", "Lør 27", "Søn 28"],
    toppStasjoner: [
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 296.1,
        gustMax: 13.8,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag. Totalt 33.2 mm nedbor."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 288.3,
        gustMax: 21.2,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 41 EI per dag."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 287.0,
        gustMax: 35.4,
        tempMin: -0.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 41 EI per dag. Vindkast opp til 35.4 m/s."
      },
      {
        navn: "ØRSTA-VOLDA LH - HELGEHORNET",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 284.4,
        gustMax: 19.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 41 EI per dag."
      },
      {
        navn: "BJERKA - VALLA",
        kommune: "HEMNES",
        fylke: "Nordland",
        totalEi: 282.2,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 40 EI per dag. Totalt 74.1 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W27",
    uke: "Uke 27",
    periode: "29.06 - 05.07.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 164.5,
    versteStasjon: "SKARDSBØFJELLET",
    versteStasjonKommune: "SOGNDAL",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 337.6,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 27 ble preget av moderat vaer der Oslo ledet med 164.5 poeng. Finnmark (150.4) og Nordland (146.8) fulgte paa de neste plassene. SKARDSBØFJELLET i Vestland ble ukens verste stasjon med 337.6 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 150.4, "Troms": 126.0, "Nordland": 146.8, "Trøndelag": 120.8, "Møre og Romsdal": 133.1, "Vestland": 126.5, "Rogaland": 107.1, "Agder": 102.9, "Telemark": 97.4, "Vestfold": 0.0, "Buskerud": 104.0, "Innlandet": 109.5, "Akershus": 0.0, "Østfold": 87.2, "Oslo": 164.5 },
    fylkerDagForDag: {
      "Finnmark": [18.6, 27.6, 27.6, 22.5, 17.4, 18.0, 18.7],
      "Troms": [14.2, 24.3, 24.3, 18.7, 14.9, 14.8, 14.8],
      "Nordland": [21.4, 27.7, 24.9, 17.5, 17.3, 18.6, 19.4],
      "Trøndelag": [15.7, 19.4, 14.6, 13.9, 16.8, 17.0, 23.4],
      "Møre og Romsdal": [19.3, 18.9, 13.2, 15.8, 19.7, 20.5, 25.7],
      "Vestland": [16.7, 16.3, 13.1, 16.7, 21.7, 19.8, 22.2],
      "Rogaland": [10.6, 11.0, 10.7, 19.1, 23.3, 13.9, 18.5],
      "Agder": [11.9, 12.8, 11.1, 17.5, 20.4, 13.6, 15.6],
      "Telemark": [10.4, 11.4, 11.2, 21.6, 17.8, 11.7, 13.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [10.2, 11.1, 11.2, 21.6, 19.1, 12.5, 18.3],
      "Innlandet": [11.7, 12.8, 13.3, 17.5, 19.3, 15.5, 19.4],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [9.8, 10.1, 10.5, 16.8, 18.2, 11.2, 10.6],
      "Oslo": [15.4, 15.7, 15.8, 33.2, 29.6, 24.8, 30.0],
    },
    dagLabels: ["Man 29", "Tir 30", "Ons 01", "Tor 02", "Fre 03", "Lør 04", "Søn 05"],
    toppStasjoner: [
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 337.6,
        gustMax: 14.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Totalt 20.5 mm nedbor."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 315.9,
        gustMax: 23.9,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 45 EI per dag."
      },
      {
        navn: "KVANNTOKOLLEN",
        kommune: "EVENES",
        fylke: "Nordland",
        totalEi: 310.6,
        gustMax: 32.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Vindkast opp til 32.1 m/s."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 301.1,
        gustMax: 22.7,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag."
      },
      {
        navn: "RV13 VIKAFJELL",
        kommune: "VIK",
        fylke: "Vestland",
        totalEi: 296.8,
        gustMax: 0,
        tempMin: -26.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag. Totalt 23.0 mm nedbor. Kulde ned til -26.9C."
      },
    ]
  },
  {
    ukeId: "2026-W28",
    uke: "Uke 28",
    periode: "06.07 - 12.07.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 145.6,
    versteStasjon: "KVANNTOKOLLEN",
    versteStasjonKommune: "EVENES",
    versteStasjonFylke: "Nordland",
    versteStasjonScore: 296.2,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 28 ble preget av moderat vaer der Nordland ledet med 145.6 poeng. Finnmark (139.4) og Oslo (137.8) fulgte paa de neste plassene. KVANNTOKOLLEN i Nordland ble ukens verste stasjon med 296.2 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 139.4, "Troms": 112.2, "Nordland": 145.6, "Trøndelag": 128.9, "Møre og Romsdal": 126.4, "Vestland": 101.5, "Rogaland": 89.3, "Agder": 80.2, "Telemark": 81.8, "Vestfold": 0.0, "Buskerud": 88.2, "Innlandet": 101.7, "Akershus": 0.0, "Østfold": 65.7, "Oslo": 137.8 },
    fylkerDagForDag: {
      "Finnmark": [24.2, 26.4, 17.6, 20.1, 15.5, 17.2, 18.4],
      "Troms": [13.5, 17.7, 15.4, 15.9, 15.6, 16.4, 17.7],
      "Nordland": [21.3, 24.8, 20.7, 20.0, 19.5, 20.4, 18.9],
      "Trøndelag": [20.4, 21.8, 24.9, 17.2, 13.4, 16.8, 14.4],
      "Møre og Romsdal": [24.6, 20.2, 19.2, 16.7, 14.7, 16.5, 14.5],
      "Vestland": [19.1, 19.6, 15.4, 12.5, 10.6, 12.2, 12.1],
      "Rogaland": [13.9, 16.2, 15.4, 11.6, 9.6, 11.0, 11.6],
      "Agder": [14.6, 17.0, 13.3, 9.5, 8.5, 7.4, 9.9],
      "Telemark": [13.4, 14.4, 12.6, 9.9, 9.0, 8.3, 14.2],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [14.8, 14.7, 12.9, 10.0, 8.6, 12.9, 14.3],
      "Innlandet": [17.8, 18.8, 19.5, 12.0, 8.8, 12.3, 12.5],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [12.1, 13.5, 11.0, 8.4, 6.5, 5.6, 8.6],
      "Oslo": [17.5, 17.6, 16.9, 15.3, 15.0, 26.4, 29.1],
    },
    dagLabels: ["Man 06", "Tir 07", "Ons 08", "Tor 09", "Fre 10", "Lør 11", "Søn 12"],
    toppStasjoner: [
      {
        navn: "KVANNTOKOLLEN",
        kommune: "EVENES",
        fylke: "Nordland",
        totalEi: 296.2,
        gustMax: 18.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag."
      },
      {
        navn: "HAMMERFEST LH - BOAZOVARRI",
        kommune: "HAMMERFEST",
        fylke: "Finnmark",
        totalEi: 280.2,
        gustMax: 21.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 40 EI per dag."
      },
      {
        navn: "KIRKENES LUFTHAVN - HØYDE 212",
        kommune: "SØR-VARANGER",
        fylke: "Finnmark",
        totalEi: 275.1,
        gustMax: 27.5,
        tempMin: 0,
        beskrivelse: "Varierende forhold med snitt 39 EI per dag. Vindkast opp til 27.5 m/s."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 271.2,
        gustMax: 18.4,
        tempMin: 0,
        beskrivelse: "Varierende forhold med snitt 39 EI per dag."
      },
      {
        navn: "LEIRFJORD",
        kommune: "LEIRFJORD",
        fylke: "Nordland",
        totalEi: 265.9,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Varierende forhold med snitt 38 EI per dag. Totalt 72.1 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W29",
    uke: "Uke 29",
    periode: "13.07 - 19.07.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 164.1,
    versteStasjon: "KVANNTOKOLLEN",
    versteStasjonKommune: "EVENES",
    versteStasjonFylke: "Nordland",
    versteStasjonScore: 385.3,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 29 ble preget av moderat vaer der Finnmark ledet med 164.1 poeng. Nordland (163.9) og Troms (155.7) fulgte paa de neste plassene. KVANNTOKOLLEN i Nordland ble ukens verste stasjon med 385.3 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 164.1, "Troms": 155.7, "Nordland": 163.9, "Trøndelag": 96.4, "Møre og Romsdal": 101.4, "Vestland": 74.9, "Rogaland": 68.5, "Agder": 63.2, "Telemark": 78.7, "Vestfold": 0.0, "Buskerud": 85.0, "Innlandet": 77.8, "Akershus": 0.0, "Østfold": 71.7, "Oslo": 142.7 },
    fylkerDagForDag: {
      "Finnmark": [19.2, 26.2, 20.7, 23.7, 23.2, 24.5, 26.6],
      "Troms": [20.6, 21.9, 20.6, 24.5, 21.6, 24.0, 22.5],
      "Nordland": [20.8, 24.0, 26.0, 24.0, 23.3, 23.9, 21.9],
      "Trøndelag": [12.9, 12.7, 12.6, 12.2, 13.0, 17.1, 15.9],
      "Møre og Romsdal": [13.5, 12.7, 12.4, 12.4, 15.4, 18.1, 16.9],
      "Vestland": [10.3, 9.7, 8.7, 8.7, 10.2, 14.2, 13.1],
      "Rogaland": [8.7, 8.9, 8.0, 7.3, 10.6, 12.8, 12.2],
      "Agder": [7.5, 7.3, 7.0, 6.4, 7.1, 12.9, 15.0],
      "Telemark": [9.0, 7.8, 7.3, 7.2, 8.1, 18.5, 20.8],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [8.9, 7.8, 7.7, 7.2, 9.3, 23.7, 20.4],
      "Innlandet": [9.2, 7.7, 6.8, 6.5, 8.0, 21.4, 18.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [7.1, 6.7, 6.0, 5.6, 6.2, 16.7, 23.4],
      "Oslo": [15.3, 14.9, 14.7, 14.6, 15.9, 35.9, 31.4],
    },
    dagLabels: ["Man 13", "Tir 14", "Ons 15", "Tor 16", "Fre 17", "Lør 18", "Søn 19"],
    toppStasjoner: [
      {
        navn: "KVANNTOKOLLEN",
        kommune: "EVENES",
        fylke: "Nordland",
        totalEi: 385.3,
        gustMax: 29.2,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 55 EI per dag. Vindkast opp til 29.2 m/s."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 357.9,
        gustMax: 30.3,
        tempMin: 4.1,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 30.3 m/s."
      },
      {
        navn: "HAMMERFEST LH - BOAZOVARRI",
        kommune: "HAMMERFEST",
        fylke: "Finnmark",
        totalEi: 354.5,
        gustMax: 26.8,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 26.8 m/s."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 339.2,
        gustMax: 25.8,
        tempMin: -0.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Vindkast opp til 25.8 m/s."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 339.0,
        gustMax: 27.0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Vindkast opp til 27.0 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W30",
    uke: "Uke 30",
    periode: "20.07 - 26.07.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 158.8,
    versteStasjon: "KONGSMARKA",
    versteStasjonKommune: "VÅGAN",
    versteStasjonFylke: "Nordland",
    versteStasjonScore: 312.9,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 30 ble preget av moderat vaer der Nordland ledet med 158.8 poeng. Finnmark (147.0) og Møre og Romsdal (136.1) fulgte paa de neste plassene. KONGSMARKA i Nordland ble ukens verste stasjon med 312.9 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 147.0, "Troms": 127.1, "Nordland": 158.8, "Trøndelag": 125.4, "Møre og Romsdal": 136.1, "Vestland": 124.5, "Rogaland": 117.2, "Agder": 103.0, "Telemark": 92.7, "Vestfold": 0.0, "Buskerud": 92.0, "Innlandet": 103.9, "Akershus": 0.0, "Østfold": 85.5, "Oslo": 131.1 },
    fylkerDagForDag: {
      "Finnmark": [20.9, 22.8, 21.6, 21.8, 22.5, 18.3, 19.1],
      "Troms": [17.8, 19.5, 20.3, 18.6, 18.6, 15.4, 16.9],
      "Nordland": [19.7, 28.1, 23.5, 21.2, 26.1, 19.9, 20.3],
      "Trøndelag": [14.1, 17.9, 20.1, 17.0, 19.4, 17.3, 19.6],
      "Møre og Romsdal": [14.4, 17.0, 19.9, 17.7, 21.7, 21.0, 24.4],
      "Vestland": [12.2, 13.3, 16.0, 13.8, 19.7, 25.5, 24.0],
      "Rogaland": [12.9, 13.8, 18.1, 13.9, 17.1, 21.8, 19.6],
      "Agder": [12.1, 12.3, 11.5, 12.7, 14.6, 19.3, 20.5],
      "Telemark": [13.1, 11.2, 11.3, 11.1, 11.9, 18.1, 16.0],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [12.0, 11.0, 10.9, 11.8, 12.3, 18.3, 15.7],
      "Innlandet": [12.7, 11.6, 15.3, 13.8, 13.7, 17.8, 19.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [13.0, 11.2, 12.7, 9.7, 10.1, 13.0, 15.8],
      "Oslo": [17.8, 16.2, 16.4, 16.6, 16.3, 29.0, 18.8],
    },
    dagLabels: ["Man 20", "Tir 21", "Ons 22", "Tor 23", "Fre 24", "Lør 25", "Søn 26"],
    toppStasjoner: [
      {
        navn: "KONGSMARKA",
        kommune: "VÅGAN",
        fylke: "Nordland",
        totalEi: 312.9,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 45 EI per dag. Totalt 135.6 mm nedbor."
      },
      {
        navn: "KRÅKENES",
        kommune: "KINN",
        fylke: "Vestland",
        totalEi: 310.6,
        gustMax: 28.6,
        tempMin: 10.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Vindkast opp til 28.6 m/s."
      },
      {
        navn: "SANDNESSJØEN - ÅSEN",
        kommune: "ALSTAHAUG",
        fylke: "Nordland",
        totalEi: 304.9,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Totalt 119.4 mm nedbor."
      },
      {
        navn: "LEIRFJORD",
        kommune: "LEIRFJORD",
        fylke: "Nordland",
        totalEi: 302.8,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Totalt 115.7 mm nedbor."
      },
      {
        navn: "ØRSTA-VOLDA LH - HELGEHORNET",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 300.9,
        gustMax: 26.3,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag. Vindkast opp til 26.3 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W31",
    uke: "Uke 31",
    periode: "27.07 - 02.08.2026",
    versteFylke: "Møre og Romsdal",
    versteFylkeScore: 156.5,
    versteStasjon: "FV42 HADDELANDSHEIA",
    versteStasjonKommune: "KVINESDAL",
    versteStasjonFylke: "Agder",
    versteStasjonScore: 403.6,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 31 ble preget av moderat vaer der Møre og Romsdal ledet med 156.5 poeng. Vestland (154.0) og Nordland (140.5) fulgte paa de neste plassene. FV42 HADDELANDSHEIA i Agder ble ukens verste stasjon med 403.6 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 120.3, "Troms": 117.1, "Nordland": 140.5, "Trøndelag": 130.7, "Møre og Romsdal": 156.5, "Vestland": 154.0, "Rogaland": 122.9, "Agder": 122.6, "Telemark": 99.5, "Vestfold": 0.0, "Buskerud": 99.3, "Innlandet": 112.6, "Akershus": 0.0, "Østfold": 86.0, "Oslo": 140.3 },
    fylkerDagForDag: {
      "Finnmark": [17.7, 14.2, 17.4, 17.8, 15.5, 22.0, 15.7],
      "Troms": [15.0, 16.0, 21.4, 16.2, 16.5, 17.6, 14.4],
      "Nordland": [18.6, 18.4, 23.0, 20.2, 23.2, 19.0, 18.1],
      "Trøndelag": [19.4, 21.5, 14.8, 16.4, 20.4, 18.2, 20.0],
      "Møre og Romsdal": [27.6, 25.9, 17.5, 17.7, 22.4, 20.9, 24.5],
      "Vestland": [25.0, 21.1, 18.7, 21.5, 21.7, 22.2, 23.8],
      "Rogaland": [21.9, 15.9, 16.0, 15.6, 16.8, 18.0, 18.7],
      "Agder": [19.5, 18.2, 16.7, 13.8, 16.5, 18.0, 19.9],
      "Telemark": [15.4, 13.1, 13.5, 14.5, 14.2, 15.1, 13.7],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [15.4, 12.3, 11.8, 15.6, 16.5, 13.6, 14.1],
      "Innlandet": [16.9, 15.5, 13.7, 16.5, 17.5, 15.5, 17.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [12.3, 11.9, 12.4, 9.5, 14.8, 12.7, 12.4],
      "Oslo": [19.2, 17.1, 15.9, 25.2, 27.5, 17.1, 18.3],
    },
    dagLabels: ["Man 27", "Tir 28", "Ons 29", "Tor 30", "Fre 31", "Lør 01", "Søn 02"],
    toppStasjoner: [
      {
        navn: "FV42 HADDELANDSHEIA",
        kommune: "KVINESDAL",
        fylke: "Agder",
        totalEi: 403.6,
        gustMax: 0,
        tempMin: -39.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 58 EI per dag. Kulde ned til -39.4C."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 375.1,
        gustMax: 16.8,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Totalt 65.0 mm nedbor."
      },
      {
        navn: "ØVSTEDAL",
        kommune: "VOSS",
        fylke: "Vestland",
        totalEi: 344.5,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Totalt 199.1 mm nedbor."
      },
      {
        navn: "BREKKE I SOGN",
        kommune: "GULEN",
        fylke: "Vestland",
        totalEi: 335.3,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Totalt 180.7 mm nedbor."
      },
      {
        navn: "HOVLANDSDAL",
        kommune: "FJALER",
        fylke: "Vestland",
        totalEi: 331.4,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 47 EI per dag. Totalt 172.6 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W32",
    uke: "Uke 32",
    periode: "03.08 - 09.08.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 165.3,
    versteStasjon: "E6 LANGFJORDBOTN",
    versteStasjonKommune: "ALTA",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 412.5,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 32 ble preget av moderat vaer der Finnmark ledet med 165.3 poeng. Oslo (158.4) og Vestland (153.7) fulgte paa de neste plassene. E6 LANGFJORDBOTN i Finnmark ble ukens verste stasjon med 412.5 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 165.3, "Troms": 128.9, "Nordland": 152.3, "Trøndelag": 130.4, "Møre og Romsdal": 143.8, "Vestland": 153.7, "Rogaland": 118.7, "Agder": 120.2, "Telemark": 113.0, "Vestfold": 0.0, "Buskerud": 112.7, "Innlandet": 119.2, "Akershus": 0.0, "Østfold": 101.7, "Oslo": 158.4 },
    fylkerDagForDag: {
      "Finnmark": [20.3, 29.6, 32.1, 23.3, 19.3, 19.1, 21.6],
      "Troms": [16.8, 20.6, 20.4, 17.2, 16.3, 18.1, 19.5],
      "Nordland": [22.1, 23.0, 19.0, 17.7, 21.7, 21.9, 26.9],
      "Trøndelag": [22.7, 18.2, 16.1, 17.0, 20.8, 17.1, 18.5],
      "Møre og Romsdal": [24.2, 18.4, 16.3, 22.0, 18.8, 20.5, 23.6],
      "Vestland": [21.8, 17.1, 18.5, 24.0, 18.5, 24.4, 29.4],
      "Rogaland": [15.9, 14.4, 15.5, 18.3, 16.7, 17.5, 20.4],
      "Agder": [15.4, 15.9, 20.3, 20.0, 17.1, 16.0, 15.5],
      "Telemark": [12.7, 13.8, 22.2, 22.2, 12.8, 13.7, 15.6],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [12.9, 13.8, 20.4, 21.1, 15.7, 14.2, 14.6],
      "Innlandet": [16.9, 14.1, 18.0, 18.2, 17.3, 17.5, 17.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [11.1, 9.6, 21.0, 22.3, 12.8, 12.9, 12.0],
      "Oslo": [16.7, 16.4, 31.9, 33.7, 25.4, 16.9, 17.4],
    },
    dagLabels: ["Man 03", "Tir 04", "Ons 05", "Tor 06", "Fre 07", "Lør 08", "Søn 09"],
    toppStasjoner: [
      {
        navn: "E6 LANGFJORDBOTN",
        kommune: "ALTA",
        fylke: "Finnmark",
        totalEi: 412.5,
        gustMax: 0,
        tempMin: -39.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 59 EI per dag. Kulde ned til -39.8C."
      },
      {
        navn: "HOVLANDSDAL",
        kommune: "FJALER",
        fylke: "Vestland",
        totalEi: 379.9,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Totalt 270.1 mm nedbor."
      },
      {
        navn: "BREKKE I SOGN",
        kommune: "GULEN",
        fylke: "Vestland",
        totalEi: 354.2,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Totalt 218.3 mm nedbor."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 351.4,
        gustMax: 14.0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 50 EI per dag. Totalt 95.1 mm nedbor."
      },
      {
        navn: "EIMHJELLEN",
        kommune: "GLOPPEN",
        fylke: "Vestland",
        totalEi: 341.0,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Totalt 192.0 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W33",
    uke: "Uke 33",
    periode: "10.08 - 16.08.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 154.8,
    versteStasjon: "E6 LANGFJORDBOTN",
    versteStasjonKommune: "ALTA",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 448.4,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 33 ble preget av moderat vaer der Finnmark ledet med 154.8 poeng. Nordland (150.6) og Møre og Romsdal (143.2) fulgte paa de neste plassene. E6 LANGFJORDBOTN i Finnmark ble ukens verste stasjon med 448.4 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 154.8, "Troms": 134.3, "Nordland": 150.6, "Trøndelag": 136.7, "Møre og Romsdal": 143.2, "Vestland": 134.6, "Rogaland": 113.2, "Agder": 111.2, "Telemark": 96.8, "Vestfold": 0.0, "Buskerud": 95.3, "Innlandet": 110.3, "Akershus": 0.0, "Østfold": 78.9, "Oslo": 143.0 },
    fylkerDagForDag: {
      "Finnmark": [24.9, 24.9, 27.2, 22.3, 20.1, 18.6, 16.8],
      "Troms": [21.1, 21.9, 24.4, 19.0, 16.6, 16.0, 15.3],
      "Nordland": [21.5, 24.6, 23.3, 21.7, 21.0, 19.3, 19.2],
      "Trøndelag": [19.6, 24.8, 19.0, 18.2, 16.5, 19.2, 19.4],
      "Møre og Romsdal": [25.0, 25.0, 18.1, 16.3, 18.5, 19.8, 20.5],
      "Vestland": [26.9, 21.0, 17.1, 16.2, 18.3, 17.6, 17.5],
      "Rogaland": [22.7, 18.3, 14.3, 12.9, 14.5, 15.0, 15.5],
      "Agder": [22.8, 16.7, 14.7, 12.8, 13.1, 16.6, 14.5],
      "Telemark": [19.0, 13.1, 12.4, 11.5, 12.9, 15.3, 12.6],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [18.6, 13.4, 12.4, 11.2, 12.4, 14.3, 13.0],
      "Innlandet": [20.0, 19.5, 15.2, 13.2, 14.0, 14.2, 14.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [16.4, 11.3, 11.3, 10.9, 9.4, 9.5, 10.1],
      "Oslo": [28.3, 17.1, 16.4, 15.9, 22.3, 21.7, 21.3],
    },
    dagLabels: ["Man 10", "Tir 11", "Ons 12", "Tor 13", "Fre 14", "Lør 15", "Søn 16"],
    toppStasjoner: [
      {
        navn: "E6 LANGFJORDBOTN",
        kommune: "ALTA",
        fylke: "Finnmark",
        totalEi: 448.4,
        gustMax: 0,
        tempMin: -39.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Kulde ned til -39.9C."
      },
      {
        navn: "FV42 HADDELANDSHEIA",
        kommune: "KVINESDAL",
        fylke: "Agder",
        totalEi: 400.3,
        gustMax: 0,
        tempMin: -39.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Kulde ned til -39.9C."
      },
      {
        navn: "FV450 HUNNEDALEN",
        kommune: "SIRDAL",
        fylke: "Agder",
        totalEi: 341.3,
        gustMax: 0,
        tempMin: -39.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Kulde ned til -39.8C."
      },
      {
        navn: "SOGNDAL LH - STOREHAUGFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 308.4,
        gustMax: 22.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag."
      },
      {
        navn: "ØRSTA-VOLDA LH - HELGEHORNET",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 305.9,
        gustMax: 19.9,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag."
      },
    ]
  },
  {
    ukeId: "2026-W34",
    uke: "Uke 34",
    periode: "17.08 - 23.08.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 183.3,
    versteStasjon: "FV42 HADDELANDSHEIA",
    versteStasjonKommune: "KVINESDAL",
    versteStasjonFylke: "Agder",
    versteStasjonScore: 403.3,
    dominerendeVaertype: "mye nedbor, vedvarende kulde",
    oppsummering: "Uke 34 ble preget av moderat vaer der Oslo ledet med 183.3 poeng. Finnmark (138.4) og Møre og Romsdal (135.8) fulgte paa de neste plassene. FV42 HADDELANDSHEIA i Agder ble ukens verste stasjon med 403.3 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 138.4, "Troms": 118.9, "Nordland": 132.1, "Trøndelag": 130.3, "Møre og Romsdal": 135.8, "Vestland": 115.2, "Rogaland": 107.0, "Agder": 107.4, "Telemark": 99.9, "Vestfold": 0.0, "Buskerud": 115.5, "Innlandet": 122.9, "Akershus": 0.0, "Østfold": 89.2, "Oslo": 183.3 },
    fylkerDagForDag: {
      "Finnmark": [21.1, 23.7, 22.1, 20.0, 16.7, 17.0, 17.8],
      "Troms": [20.1, 23.7, 17.7, 14.3, 13.0, 14.7, 15.4],
      "Nordland": [22.4, 22.4, 19.2, 17.4, 17.2, 16.1, 17.4],
      "Trøndelag": [20.8, 20.0, 17.6, 21.3, 16.7, 16.7, 17.2],
      "Møre og Romsdal": [18.8, 19.1, 16.6, 20.4, 25.1, 19.3, 16.5],
      "Vestland": [17.3, 14.8, 14.0, 14.6, 20.0, 19.0, 15.5],
      "Rogaland": [17.2, 14.4, 12.9, 12.5, 16.0, 17.9, 16.1],
      "Agder": [14.6, 15.7, 16.1, 16.2, 15.3, 14.8, 14.7],
      "Telemark": [13.3, 13.9, 13.7, 14.1, 14.9, 13.7, 16.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [15.7, 16.4, 14.7, 18.4, 16.5, 17.8, 16.0],
      "Innlandet": [16.6, 16.1, 15.8, 16.3, 18.4, 21.0, 18.7],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [14.4, 13.6, 11.3, 14.0, 12.3, 12.5, 11.1],
      "Oslo": [21.7, 25.3, 23.4, 28.9, 27.3, 29.8, 26.9],
    },
    dagLabels: ["Man 17", "Tir 18", "Ons 19", "Tor 20", "Fre 21", "Lør 22", "Søn 23"],
    toppStasjoner: [
      {
        navn: "FV42 HADDELANDSHEIA",
        kommune: "KVINESDAL",
        fylke: "Agder",
        totalEi: 403.3,
        gustMax: 0,
        tempMin: -39.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 58 EI per dag. Kulde ned til -39.9C."
      },
      {
        navn: "FV450 HUNNEDALEN",
        kommune: "SIRDAL",
        fylke: "Agder",
        totalEi: 324.4,
        gustMax: 0,
        tempMin: -39.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag. Kulde ned til -39.2C."
      },
      {
        navn: "RINGVASSØYA - STRANDMO",
        kommune: "KARLSØY",
        fylke: "Troms",
        totalEi: 318.9,
        gustMax: 0,
        tempMin: -45.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag. Kulde ned til -45.9C."
      },
      {
        navn: "ERESFJORD",
        kommune: "MOLDE",
        fylke: "Møre og Romsdal",
        totalEi: 282.5,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 40 EI per dag. Totalt 75.0 mm nedbor."
      },
      {
        navn: "VARDØ LUFTHAVN - DOMEN",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 278.9,
        gustMax: 13.6,
        tempMin: 0,
        beskrivelse: "Varierende forhold med snitt 40 EI per dag."
      },
    ]
  },
  {
    ukeId: "2026-W35",
    uke: "Uke 35",
    periode: "24.08 - 30.08.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 160.8,
    versteStasjon: "FV450 HUNNEDALEN",
    versteStasjonKommune: "SIRDAL",
    versteStasjonFylke: "Agder",
    versteStasjonScore: 398.4,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 35 ble preget av moderat vaer der Finnmark ledet med 160.8 poeng. Oslo (140.3) og Nordland (129.0) fulgte paa de neste plassene. FV450 HUNNEDALEN i Agder ble ukens verste stasjon med 398.4 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 160.8, "Troms": 124.5, "Nordland": 129.0, "Trøndelag": 97.7, "Møre og Romsdal": 95.9, "Vestland": 96.6, "Rogaland": 91.3, "Agder": 114.7, "Telemark": 105.2, "Vestfold": 0.0, "Buskerud": 95.1, "Innlandet": 102.6, "Akershus": 0.0, "Østfold": 79.3, "Oslo": 140.3 },
    fylkerDagForDag: {
      "Finnmark": [18.1, 23.0, 29.7, 24.1, 20.7, 21.3, 23.9],
      "Troms": [17.6, 20.2, 18.6, 16.9, 15.3, 18.4, 17.5],
      "Nordland": [21.8, 21.9, 16.7, 15.5, 15.3, 20.0, 17.8],
      "Trøndelag": [16.5, 14.2, 12.2, 10.9, 12.7, 15.1, 16.1],
      "Møre og Romsdal": [14.8, 13.0, 11.9, 11.6, 15.6, 14.5, 14.5],
      "Vestland": [14.1, 12.8, 11.4, 11.6, 15.0, 16.6, 15.1],
      "Rogaland": [14.0, 11.5, 10.0, 10.1, 13.0, 17.0, 15.7],
      "Agder": [13.6, 13.7, 13.8, 14.4, 19.0, 23.6, 16.6],
      "Telemark": [11.8, 11.3, 10.9, 11.0, 12.9, 29.4, 17.9],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [11.7, 10.9, 10.5, 11.0, 12.0, 22.0, 17.0],
      "Innlandet": [14.8, 12.1, 10.8, 12.1, 15.3, 20.7, 16.8],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [11.1, 9.8, 9.2, 8.7, 11.6, 15.5, 13.4],
      "Oslo": [16.3, 15.7, 15.4, 15.3, 16.4, 34.8, 26.4],
    },
    dagLabels: ["Man 24", "Tir 25", "Ons 26", "Tor 27", "Fre 28", "Lør 29", "Søn 30"],
    toppStasjoner: [
      {
        navn: "FV450 HUNNEDALEN",
        kommune: "SIRDAL",
        fylke: "Agder",
        totalEi: 398.4,
        gustMax: 0,
        tempMin: -39.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Kulde ned til -39.8C."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 318.5,
        gustMax: 23.9,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 310.9,
        gustMax: 25.8,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 44 EI per dag. Vindkast opp til 25.8 m/s."
      },
      {
        navn: "HAMMERFEST LH - BOAZOVARRI",
        kommune: "HAMMERFEST",
        fylke: "Finnmark",
        totalEi: 302.8,
        gustMax: 24.3,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 43 EI per dag."
      },
      {
        navn: "VARDØ LUFTHAVN - DOMEN",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 295.9,
        gustMax: 20.0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 42 EI per dag."
      },
    ]
  },
  {
    ukeId: "2026-W36",
    uke: "Uke 36",
    periode: "31.08 - 06.09.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 158.7,
    versteStasjon: "FV42 HADDELANDSHEIA",
    versteStasjonKommune: "KVINESDAL",
    versteStasjonFylke: "Agder",
    versteStasjonScore: 397.6,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 36 ble preget av moderat vaer der Finnmark ledet med 158.7 poeng. Nordland (136.9) og Oslo (136.6) fulgte paa de neste plassene. FV42 HADDELANDSHEIA i Agder ble ukens verste stasjon med 397.6 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 158.7, "Troms": 133.2, "Nordland": 136.9, "Trøndelag": 123.8, "Møre og Romsdal": 130.7, "Vestland": 132.1, "Rogaland": 125.4, "Agder": 133.5, "Telemark": 113.9, "Vestfold": 0.0, "Buskerud": 107.2, "Innlandet": 117.0, "Akershus": 0.0, "Østfold": 94.2, "Oslo": 136.6 },
    fylkerDagForDag: {
      "Finnmark": [19.1, 17.6, 20.8, 20.6, 26.3, 27.0, 27.3],
      "Troms": [16.6, 15.8, 17.6, 20.1, 21.6, 21.1, 20.4],
      "Nordland": [18.7, 21.7, 19.2, 21.6, 18.9, 17.7, 19.1],
      "Trøndelag": [18.2, 17.7, 15.7, 20.0, 17.8, 15.0, 19.4],
      "Møre og Romsdal": [17.6, 15.1, 20.9, 22.8, 16.2, 16.3, 21.8],
      "Vestland": [15.8, 15.1, 22.8, 20.8, 18.9, 18.7, 20.0],
      "Rogaland": [12.9, 12.6, 19.8, 16.8, 19.5, 25.5, 18.3],
      "Agder": [16.5, 14.9, 19.4, 19.1, 22.5, 22.9, 18.2],
      "Telemark": [16.1, 12.5, 14.0, 14.3, 20.2, 19.2, 17.6],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [15.0, 12.9, 14.1, 13.6, 18.3, 16.9, 16.4],
      "Innlandet": [17.1, 15.4, 16.4, 16.6, 16.2, 16.9, 18.4],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [12.3, 11.9, 13.3, 13.3, 16.1, 14.4, 12.9],
      "Oslo": [24.6, 16.1, 16.7, 16.9, 17.6, 25.4, 19.3],
    },
    dagLabels: ["Man 31", "Tir 01", "Ons 02", "Tor 03", "Fre 04", "Lør 05", "Søn 06"],
    toppStasjoner: [
      {
        navn: "FV42 HADDELANDSHEIA",
        kommune: "KVINESDAL",
        fylke: "Agder",
        totalEi: 397.6,
        gustMax: 0,
        tempMin: -39.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Totalt 21.7 mm nedbor. Kulde ned til -39.9C."
      },
      {
        navn: "FV450 HUNNEDALEN",
        kommune: "SIRDAL",
        fylke: "Agder",
        totalEi: 364.5,
        gustMax: 0,
        tempMin: -31.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Totalt 34.3 mm nedbor. Kulde ned til -31.9C."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 322.3,
        gustMax: 18.2,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag. Totalt 32.4 mm nedbor."
      },
      {
        navn: "VARDØ LUFTHAVN - DOMEN",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 319.4,
        gustMax: 22.6,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag."
      },
      {
        navn: "SØYLAND I GJESDAL",
        kommune: "GJESDAL",
        fylke: "Rogaland",
        totalEi: 288.1,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 41 EI per dag. Totalt 86.2 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W37",
    uke: "Uke 37",
    periode: "07.09 - 13.09.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 193.7,
    versteStasjon: "TROMSØ LH - STORKJØLEN",
    versteStasjonKommune: "TROMSØ",
    versteStasjonFylke: "Troms",
    versteStasjonScore: 364.0,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 37 ble preget av moderat vaer der Oslo ledet med 193.7 poeng. Finnmark (180.7) og Nordland (165.4) fulgte paa de neste plassene. TROMSØ LH - STORKJØLEN i Troms ble ukens verste stasjon med 364.0 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 180.7, "Troms": 150.8, "Nordland": 165.4, "Trøndelag": 141.6, "Møre og Romsdal": 153.2, "Vestland": 153.3, "Rogaland": 140.8, "Agder": 145.2, "Telemark": 134.7, "Vestfold": 0.0, "Buskerud": 128.0, "Innlandet": 134.9, "Akershus": 0.0, "Østfold": 119.6, "Oslo": 193.7 },
    fylkerDagForDag: {
      "Finnmark": [28.2, 29.9, 29.5, 25.7, 20.0, 19.5, 27.9],
      "Troms": [23.1, 21.6, 22.3, 21.2, 17.7, 17.7, 27.2],
      "Nordland": [23.5, 23.6, 21.6, 20.7, 20.7, 21.4, 33.9],
      "Trøndelag": [19.7, 20.6, 21.6, 19.0, 19.5, 18.2, 23.0],
      "Møre og Romsdal": [22.1, 20.2, 26.2, 19.9, 20.7, 20.9, 23.2],
      "Vestland": [25.7, 24.2, 23.3, 18.8, 20.6, 21.1, 19.6],
      "Rogaland": [21.2, 22.4, 21.5, 16.6, 20.3, 19.6, 19.2],
      "Agder": [21.9, 22.4, 21.0, 17.4, 21.6, 22.1, 18.8],
      "Telemark": [21.8, 18.7, 18.3, 17.5, 19.6, 19.6, 19.2],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [21.5, 16.1, 17.6, 18.2, 16.7, 19.6, 18.3],
      "Innlandet": [20.0, 19.5, 20.1, 19.1, 18.4, 18.7, 19.1],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [22.5, 19.0, 15.1, 18.1, 16.6, 14.8, 13.5],
      "Oslo": [33.7, 27.4, 26.4, 28.6, 19.5, 29.2, 28.9],
    },
    dagLabels: ["Man 07", "Tir 08", "Ons 09", "Tor 10", "Fre 11", "Lør 12", "Søn 13"],
    toppStasjoner: [
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 364.0,
        gustMax: 35.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 35.1 m/s."
      },
      {
        navn: "FV450 HUNNEDALEN",
        kommune: "SIRDAL",
        fylke: "Agder",
        totalEi: 349.4,
        gustMax: 0,
        tempMin: -39.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 50 EI per dag. Totalt 27.9 mm nedbor. Kulde ned til -39.9C."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 349.3,
        gustMax: 25.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 50 EI per dag. Vindkast opp til 25.4 m/s."
      },
      {
        navn: "HAMMERFEST LH - BOAZOVARRI",
        kommune: "HAMMERFEST",
        fylke: "Finnmark",
        totalEi: 341.3,
        gustMax: 25.3,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Vindkast opp til 25.3 m/s."
      },
      {
        navn: "FV42 HADDELANDSHEIA",
        kommune: "KVINESDAL",
        fylke: "Agder",
        totalEi: 325.8,
        gustMax: 0,
        tempMin: -32.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 47 EI per dag. Kulde ned til -32.0C."
      },
    ]
  },
  {
    ukeId: "2026-W38",
    uke: "Uke 38",
    periode: "14.09 - 20.09.2026",
    versteFylke: "Oslo",
    versteFylkeScore: 189.2,
    versteStasjon: "FV614 GRYTADALEN",
    versteStasjonKommune: "BREMANGER",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 418.8,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 38 ble preget av moderat vaer der Oslo ledet med 189.2 poeng. Vestland (179.2) og Finnmark (171.1) fulgte paa de neste plassene. FV614 GRYTADALEN i Vestland ble ukens verste stasjon med 418.8 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 171.1, "Troms": 149.2, "Nordland": 154.1, "Trøndelag": 137.6, "Møre og Romsdal": 163.7, "Vestland": 179.2, "Rogaland": 159.4, "Agder": 158.7, "Telemark": 128.2, "Vestfold": 0.0, "Buskerud": 129.5, "Innlandet": 143.0, "Akershus": 0.0, "Østfold": 119.8, "Oslo": 189.2 },
    fylkerDagForDag: {
      "Finnmark": [28.5, 23.6, 26.9, 24.1, 25.8, 21.4, 20.8],
      "Troms": [25.9, 20.8, 18.4, 25.2, 20.9, 19.5, 18.5],
      "Nordland": [24.9, 21.0, 23.5, 24.0, 21.0, 19.9, 19.8],
      "Trøndelag": [18.0, 17.5, 21.3, 19.5, 17.7, 20.4, 23.2],
      "Møre og Romsdal": [18.5, 21.9, 25.2, 20.1, 19.9, 24.7, 33.4],
      "Vestland": [17.7, 24.8, 25.0, 20.7, 26.2, 29.8, 35.0],
      "Rogaland": [16.9, 21.7, 25.3, 19.9, 25.3, 22.9, 27.4],
      "Agder": [16.4, 24.7, 25.2, 19.7, 24.9, 23.4, 24.4],
      "Telemark": [14.1, 19.5, 21.3, 15.4, 21.3, 18.5, 18.1],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [14.7, 20.5, 19.6, 17.1, 19.7, 18.9, 19.0],
      "Innlandet": [17.5, 23.4, 21.9, 18.7, 19.3, 20.8, 21.4],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [12.5, 18.8, 18.7, 15.3, 19.2, 19.1, 16.2],
      "Oslo": [17.2, 30.6, 30.5, 26.3, 30.0, 27.7, 26.9],
    },
    dagLabels: ["Man 14", "Tir 15", "Ons 16", "Tor 17", "Fre 18", "Lør 19", "Søn 20"],
    toppStasjoner: [
      {
        navn: "FV614 GRYTADALEN",
        kommune: "BREMANGER",
        fylke: "Vestland",
        totalEi: 418.8,
        gustMax: 0,
        tempMin: -31.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 60 EI per dag. Totalt 177.4 mm nedbor. Kulde ned til -31.0C."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 398.2,
        gustMax: 22.0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Totalt 147.0 mm nedbor."
      },
      {
        navn: "EIKEMO",
        kommune: "ETNE",
        fylke: "Vestland",
        totalEi: 352.9,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 50 EI per dag. Totalt 245.6 mm nedbor."
      },
      {
        navn: "BREKKE I SOGN",
        kommune: "GULEN",
        fylke: "Vestland",
        totalEi: 351.7,
        gustMax: 0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 50 EI per dag. Totalt 213.4 mm nedbor."
      },
      {
        navn: "RØLDALSFJELLET - ELVERSHEI",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 337.0,
        gustMax: 30.2,
        tempMin: 1.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Vindkast opp til 30.2 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W39",
    uke: "Uke 39",
    periode: "21.09 - 27.09.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 167.9,
    versteStasjon: "FV705 LANGSVOLA",
    versteStasjonKommune: "TYDAL",
    versteStasjonFylke: "Trøndelag",
    versteStasjonScore: 1248.6,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 39 ble preget av moderat vaer der Nordland ledet med 167.9 poeng. Finnmark (164.6) og Trøndelag (154.3) fulgte paa de neste plassene. FV705 LANGSVOLA i Trøndelag ble ukens verste stasjon med 1248.6 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 164.6, "Troms": 151.8, "Nordland": 167.9, "Trøndelag": 154.3, "Møre og Romsdal": 148.6, "Vestland": 149.5, "Rogaland": 134.1, "Agder": 129.0, "Telemark": 110.0, "Vestfold": 0.0, "Buskerud": 112.6, "Innlandet": 133.2, "Akershus": 0.0, "Østfold": 102.0, "Oslo": 151.0 },
    fylkerDagForDag: {
      "Finnmark": [24.9, 23.4, 26.2, 19.7, 25.3, 23.6, 21.5],
      "Troms": [23.7, 22.4, 23.2, 16.9, 21.9, 19.9, 23.8],
      "Nordland": [24.4, 25.2, 24.8, 20.2, 23.2, 24.1, 26.0],
      "Trøndelag": [26.2, 20.4, 27.6, 21.7, 20.6, 19.2, 18.6],
      "Møre og Romsdal": [28.2, 20.5, 20.8, 20.4, 19.0, 20.7, 19.0],
      "Vestland": [24.4, 18.5, 22.7, 22.0, 19.3, 21.9, 20.7],
      "Rogaland": [22.5, 14.6, 19.3, 24.7, 16.5, 18.3, 18.2],
      "Agder": [20.2, 14.9, 17.3, 21.2, 18.5, 17.9, 19.0],
      "Telemark": [15.4, 14.2, 14.3, 20.1, 15.3, 15.0, 15.7],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [15.0, 14.6, 15.4, 19.1, 16.0, 16.9, 15.6],
      "Innlandet": [21.6, 17.9, 17.3, 20.0, 17.8, 18.9, 19.7],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [16.5, 14.1, 13.4, 16.1, 14.5, 13.7, 13.7],
      "Oslo": [17.6, 17.3, 21.3, 28.3, 22.2, 24.9, 19.4],
    },
    dagLabels: ["Man 21", "Tir 22", "Ons 23", "Tor 24", "Fre 25", "Lør 26", "Søn 27"],
    toppStasjoner: [
      {
        navn: "FV705 LANGSVOLA",
        kommune: "TYDAL",
        fylke: "Trøndelag",
        totalEi: 1248.6,
        gustMax: 0,
        tempMin: -26.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 178 EI per dag. Totalt 2051.5 mm nedbor. Kulde ned til -26.5C."
      },
      {
        navn: "FV614 GRYTADALEN",
        kommune: "BREMANGER",
        fylke: "Vestland",
        totalEi: 394.3,
        gustMax: 0,
        tempMin: -30.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 56 EI per dag. Totalt 30.4 mm nedbor. Kulde ned til -30.0C."
      },
      {
        navn: "FV42 HADDELANDSHEIA",
        kommune: "KVINESDAL",
        fylke: "Agder",
        totalEi: 364.8,
        gustMax: 0,
        tempMin: -32.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Kulde ned til -32.6C."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 337.9,
        gustMax: 26.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 48 EI per dag. Vindkast opp til 26.1 m/s."
      },
      {
        navn: "SKARDSBØFJELLET",
        kommune: "SOGNDAL",
        fylke: "Vestland",
        totalEi: 318.7,
        gustMax: 12.0,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 46 EI per dag. Totalt 34.9 mm nedbor."
      },
    ]
  },
  {
    ukeId: "2026-W40",
    uke: "Uke 40",
    periode: "28.09 - 04.10.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 178.5,
    versteStasjon: "FV614 GRYTADALEN",
    versteStasjonKommune: "BREMANGER",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 434.9,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 40 ble preget av moderat vaer der Finnmark ledet med 178.5 poeng. Nordland (169.2) og Troms (153.6) fulgte paa de neste plassene. FV614 GRYTADALEN i Vestland ble ukens verste stasjon med 434.9 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 178.5, "Troms": 153.6, "Nordland": 169.2, "Trøndelag": 134.2, "Møre og Romsdal": 127.5, "Vestland": 143.3, "Rogaland": 123.7, "Agder": 136.8, "Telemark": 127.5, "Vestfold": 0.0, "Buskerud": 123.9, "Innlandet": 136.3, "Akershus": 0.0, "Østfold": 113.1, "Oslo": 150.9 },
    fylkerDagForDag: {
      "Finnmark": [33.0, 26.8, 26.3, 21.4, 26.0, 21.7, 23.3],
      "Troms": [25.7, 27.4, 21.8, 17.9, 17.7, 19.5, 23.6],
      "Nordland": [27.7, 29.4, 23.6, 19.0, 17.7, 23.2, 28.6],
      "Trøndelag": [19.3, 20.0, 20.3, 17.8, 15.7, 19.9, 21.2],
      "Møre og Romsdal": [20.9, 16.8, 16.6, 13.9, 15.1, 21.8, 22.4],
      "Vestland": [21.7, 17.6, 17.5, 15.9, 19.2, 24.6, 26.8],
      "Rogaland": [17.7, 15.3, 16.5, 15.1, 17.5, 21.2, 20.4],
      "Agder": [20.3, 19.1, 19.9, 17.0, 19.4, 19.7, 21.4],
      "Telemark": [17.6, 17.0, 19.9, 16.0, 20.4, 19.8, 16.8],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [18.1, 17.1, 17.5, 15.6, 20.0, 19.0, 16.6],
      "Innlandet": [19.7, 19.2, 18.6, 18.7, 19.1, 20.0, 21.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [16.5, 14.7, 16.6, 14.4, 16.9, 17.5, 16.5],
      "Oslo": [18.7, 19.1, 21.4, 17.2, 28.6, 27.8, 18.1],
    },
    dagLabels: ["Man 28", "Tir 29", "Ons 30", "Tor 01", "Fre 02", "Lør 03", "Søn 04"],
    toppStasjoner: [
      {
        navn: "FV614 GRYTADALEN",
        kommune: "BREMANGER",
        fylke: "Vestland",
        totalEi: 434.9,
        gustMax: 0,
        tempMin: -30.1,
        beskrivelse: "Ekstremt vaer hele uken med snitt 62 EI per dag. Totalt 81.3 mm nedbor. Kulde ned til -30.1C."
      },
      {
        navn: "RØLDALSFJELLET - ELVERSHEI",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 372.6,
        gustMax: 34.4,
        tempMin: 2.1,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag. Vindkast opp til 34.4 m/s."
      },
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 369.0,
        gustMax: 38.2,
        tempMin: 1.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag. Vindkast opp til 38.2 m/s."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 358.6,
        gustMax: 35.9,
        tempMin: 0.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 35.9 m/s."
      },
      {
        navn: "ØRSTA-VOLDA LH - HELGEHORNET",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 350.9,
        gustMax: 29.4,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 50 EI per dag. Vindkast opp til 29.4 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W41",
    uke: "Uke 41",
    periode: "05.10 - 11.10.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 238.0,
    versteStasjon: "FV614 GRYTADALEN",
    versteStasjonKommune: "BREMANGER",
    versteStasjonFylke: "Vestland",
    versteStasjonScore: 445.9,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 41 ble preget av hardt vaer i Finnmark som vant med 238.0 poeng. Nordland (210.6) og Troms (197.7) fulgte paa de neste plassene. FV614 GRYTADALEN i Vestland ble ukens verste stasjon med 445.9 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 238.0, "Troms": 197.7, "Nordland": 210.6, "Trøndelag": 175.4, "Møre og Romsdal": 167.2, "Vestland": 171.8, "Rogaland": 154.5, "Agder": 155.3, "Telemark": 155.3, "Vestfold": 0.0, "Buskerud": 148.6, "Innlandet": 167.6, "Akershus": 0.0, "Østfold": 163.7, "Oslo": 175.8 },
    fylkerDagForDag: {
      "Finnmark": [26.6, 31.6, 41.4, 37.2, 31.2, 36.8, 33.2],
      "Troms": [24.2, 29.0, 34.7, 29.9, 27.1, 27.6, 25.2],
      "Nordland": [31.2, 36.8, 30.4, 27.5, 26.9, 28.5, 29.3],
      "Trøndelag": [21.8, 31.9, 24.0, 22.4, 23.5, 27.2, 24.6],
      "Møre og Romsdal": [24.8, 35.0, 25.7, 22.0, 22.0, 19.6, 18.1],
      "Vestland": [30.8, 29.4, 23.5, 21.1, 22.4, 24.3, 20.3],
      "Rogaland": [29.1, 22.4, 18.8, 20.4, 21.8, 24.1, 17.9],
      "Agder": [19.6, 19.1, 19.2, 25.9, 23.3, 26.8, 21.4],
      "Telemark": [17.2, 16.0, 16.5, 29.0, 20.4, 30.2, 26.0],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [16.5, 16.2, 16.7, 23.7, 21.1, 28.7, 25.7],
      "Innlandet": [20.2, 21.4, 20.0, 24.7, 24.6, 29.2, 27.5],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [20.0, 17.8, 15.4, 36.2, 23.4, 26.6, 24.3],
      "Oslo": [22.9, 17.7, 18.1, 28.5, 23.9, 34.9, 29.8],
    },
    dagLabels: ["Man 05", "Tir 06", "Ons 07", "Tor 08", "Fre 09", "Lør 10", "Søn 11"],
    toppStasjoner: [
      {
        navn: "FV614 GRYTADALEN",
        kommune: "BREMANGER",
        fylke: "Vestland",
        totalEi: 445.9,
        gustMax: 0,
        tempMin: -29.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Totalt 132.9 mm nedbor. Kulde ned til -29.9C."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 374.2,
        gustMax: 30.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag. Vindkast opp til 30.1 m/s."
      },
      {
        navn: "VARDØ LUFTHAVN - DOMEN",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 368.5,
        gustMax: 27.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag. Vindkast opp til 27.1 m/s."
      },
      {
        navn: "SØMNA - KVALØYFJELLET",
        kommune: "SØMNA",
        fylke: "Nordland",
        totalEi: 358.2,
        gustMax: 47.4,
        tempMin: 1.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 47.4 m/s."
      },
      {
        navn: "HAMMERFEST LH - BOAZOVARRI",
        kommune: "HAMMERFEST",
        fylke: "Finnmark",
        totalEi: 357.2,
        gustMax: 28.5,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 28.5 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W42",
    uke: "Uke 42",
    periode: "12.10 - 18.10.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 261.6,
    versteStasjon: "NARVIK - FAGERNESFJELLET",
    versteStasjonKommune: "NARVIK",
    versteStasjonFylke: "Nordland",
    versteStasjonScore: 448.7,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 42 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 261.6 poeng. Nordland (229.7) og Troms (226.6) fulgte paa de neste plassene. NARVIK - FAGERNESFJELLET i Nordland ble ukens verste stasjon med 448.7 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 261.6, "Troms": 226.6, "Nordland": 229.7, "Trøndelag": 169.7, "Møre og Romsdal": 177.6, "Vestland": 178.7, "Rogaland": 157.8, "Agder": 157.1, "Telemark": 151.9, "Vestfold": 0.0, "Buskerud": 142.9, "Innlandet": 169.0, "Akershus": 0.0, "Østfold": 143.8, "Oslo": 156.4 },
    fylkerDagForDag: {
      "Finnmark": [28.0, 40.2, 39.9, 39.5, 35.1, 40.2, 38.7],
      "Troms": [26.4, 36.1, 32.7, 28.4, 32.9, 35.6, 34.5],
      "Nordland": [28.1, 33.7, 32.2, 33.6, 37.5, 34.1, 30.5],
      "Trøndelag": [22.7, 26.5, 23.9, 23.5, 24.9, 26.2, 22.0],
      "Møre og Romsdal": [19.2, 25.4, 26.5, 29.1, 28.9, 26.7, 21.8],
      "Vestland": [21.0, 28.8, 26.7, 32.1, 26.6, 22.7, 20.8],
      "Rogaland": [22.7, 27.4, 24.0, 24.0, 20.4, 21.6, 17.7],
      "Agder": [22.4, 30.6, 23.9, 19.8, 19.4, 21.3, 19.7],
      "Telemark": [21.4, 28.4, 25.7, 18.6, 16.7, 21.9, 19.2],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [21.1, 24.9, 24.3, 17.0, 16.7, 19.1, 19.8],
      "Innlandet": [23.4, 30.1, 26.1, 21.9, 21.7, 23.7, 22.1],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [21.7, 22.1, 23.9, 20.0, 17.1, 20.4, 18.6],
      "Oslo": [22.6, 23.6, 31.4, 22.5, 18.0, 19.1, 19.2],
    },
    dagLabels: ["Man 12", "Tir 13", "Ons 14", "Tor 15", "Fre 16", "Lør 17", "Søn 18"],
    toppStasjoner: [
      {
        navn: "NARVIK - FAGERNESFJELLET",
        kommune: "NARVIK",
        fylke: "Nordland",
        totalEi: 448.7,
        gustMax: 35.3,
        tempMin: -3.9,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Vindkast opp til 35.3 m/s."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 447.8,
        gustMax: 38.0,
        tempMin: 0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 64 EI per dag. Vindkast opp til 38.0 m/s."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 434.8,
        gustMax: 36.0,
        tempMin: -4.6,
        beskrivelse: "Ekstremt vaer hele uken med snitt 62 EI per dag. Vindkast opp til 36.0 m/s."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 432.9,
        gustMax: 31.8,
        tempMin: 0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 62 EI per dag. Vindkast opp til 31.8 m/s."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 425.8,
        gustMax: 39.2,
        tempMin: -0.6,
        beskrivelse: "Ekstremt vaer hele uken med snitt 61 EI per dag. Vindkast opp til 39.2 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W43",
    uke: "Uke 43",
    periode: "19.10 - 25.10.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 231.2,
    versteStasjon: "RV3 SVINGEN",
    versteStasjonKommune: "ELVERUM",
    versteStasjonFylke: "Innlandet",
    versteStasjonScore: 498.7,
    dominerendeVaertype: "Sterk vind, mye nedbor, temperaturer naer frysepunktet",
    oppsummering: "Uke 43 ble preget av hardt vaer i Finnmark som vant med 231.2 poeng. Oslo (209.2) og Agder (200.8) fulgte paa de neste plassene. RV3 SVINGEN i Innlandet ble ukens verste stasjon med 498.7 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 231.2, "Troms": 190.8, "Nordland": 198.2, "Trøndelag": 161.8, "Møre og Romsdal": 141.1, "Vestland": 152.1, "Rogaland": 152.5, "Agder": 200.8, "Telemark": 195.9, "Vestfold": 0.0, "Buskerud": 179.1, "Innlandet": 185.3, "Akershus": 0.0, "Østfold": 164.1, "Oslo": 209.2 },
    fylkerDagForDag: {
      "Finnmark": [41.2, 33.1, 29.3, 32.6, 32.1, 29.7, 33.2],
      "Troms": [39.6, 28.4, 22.6, 24.6, 24.7, 23.6, 27.3],
      "Nordland": [40.1, 27.0, 24.8, 26.5, 24.5, 24.8, 30.5],
      "Trøndelag": [22.7, 22.0, 26.4, 22.1, 18.1, 23.6, 26.9],
      "Møre og Romsdal": [21.7, 19.6, 20.8, 17.9, 17.6, 20.5, 23.0],
      "Vestland": [20.8, 20.8, 20.6, 20.8, 20.6, 22.9, 25.6],
      "Rogaland": [18.6, 18.1, 18.3, 22.4, 20.8, 20.0, 34.3],
      "Agder": [20.4, 23.4, 28.3, 31.9, 24.6, 30.0, 42.2],
      "Telemark": [20.3, 20.7, 30.5, 31.2, 24.9, 28.2, 40.1],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [20.8, 20.1, 27.6, 27.5, 23.5, 24.8, 34.8],
      "Innlandet": [23.0, 22.8, 29.3, 26.8, 22.7, 26.7, 34.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [20.5, 20.4, 23.6, 25.2, 21.7, 21.3, 31.4],
      "Oslo": [19.5, 19.3, 31.3, 34.6, 32.2, 30.8, 41.5],
    },
    dagLabels: ["Man 19", "Tir 20", "Ons 21", "Tor 22", "Fre 23", "Lør 24", "Søn 25"],
    toppStasjoner: [
      {
        navn: "RV3 SVINGEN",
        kommune: "ELVERUM",
        fylke: "Innlandet",
        totalEi: 498.7,
        gustMax: 0,
        tempMin: -0.0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 71 EI per dag. Totalt 732.6 mm nedbor."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 433.8,
        gustMax: 42.6,
        tempMin: 0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 62 EI per dag. Vindkast opp til 42.6 m/s."
      },
      {
        navn: "VARDØ LUFTHAVN - DOMEN",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 420.1,
        gustMax: 29.1,
        tempMin: 0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 60 EI per dag. Vindkast opp til 29.1 m/s."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 416.4,
        gustMax: 33.6,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 59 EI per dag. Vindkast opp til 33.6 m/s."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 409.0,
        gustMax: 40.1,
        tempMin: -0.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 58 EI per dag. Vindkast opp til 40.1 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W44",
    uke: "Uke 44",
    periode: "26.10 - 01.11.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 198.6,
    versteStasjon: "JUVVASSHØE",
    versteStasjonKommune: "LOM",
    versteStasjonFylke: "Innlandet",
    versteStasjonScore: 382.4,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 44 ble preget av moderat vaer der Finnmark ledet med 198.6 poeng. Nordland (192.2) og Oslo (185.6) fulgte paa de neste plassene. JUVVASSHØE i Innlandet ble ukens verste stasjon med 382.4 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 198.6, "Troms": 170.6, "Nordland": 192.2, "Trøndelag": 157.4, "Møre og Romsdal": 165.0, "Vestland": 169.7, "Rogaland": 151.8, "Agder": 160.6, "Telemark": 145.7, "Vestfold": 0.0, "Buskerud": 145.0, "Innlandet": 160.9, "Akershus": 0.0, "Østfold": 145.5, "Oslo": 185.6 },
    fylkerDagForDag: {
      "Finnmark": [29.9, 25.3, 28.2, 27.6, 25.7, 31.8, 30.1],
      "Troms": [25.3, 20.0, 24.3, 22.8, 21.8, 28.5, 27.9],
      "Nordland": [26.0, 24.7, 28.4, 33.4, 23.9, 28.3, 27.5],
      "Trøndelag": [22.4, 23.9, 20.2, 25.2, 21.5, 20.0, 24.2],
      "Møre og Romsdal": [24.8, 25.7, 25.7, 28.2, 19.8, 17.1, 23.7],
      "Vestland": [25.5, 28.3, 29.0, 26.0, 20.4, 18.4, 22.1],
      "Rogaland": [30.0, 26.3, 24.6, 18.6, 16.6, 16.6, 19.1],
      "Agder": [30.7, 30.5, 25.1, 22.6, 16.5, 17.1, 18.1],
      "Telemark": [24.9, 28.0, 21.6, 19.3, 15.9, 17.7, 18.3],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [23.2, 25.1, 21.1, 18.1, 18.0, 18.6, 20.9],
      "Innlandet": [26.7, 26.8, 23.6, 21.6, 20.4, 19.5, 22.3],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [25.0, 27.7, 23.1, 19.6, 17.0, 17.2, 15.9],
      "Oslo": [30.6, 32.9, 28.6, 26.7, 18.7, 23.4, 24.7],
    },
    dagLabels: ["Man 26", "Tir 27", "Ons 28", "Tor 29", "Fre 30", "Lør 31", "Søn 01"],
    toppStasjoner: [
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 382.4,
        gustMax: 36.6,
        tempMin: -4.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 55 EI per dag. Vindkast opp til 36.6 m/s."
      },
      {
        navn: "TROMSØ LH - STORKJØLEN",
        kommune: "TROMSØ",
        fylke: "Troms",
        totalEi: 367.5,
        gustMax: 31.3,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 31.3 m/s."
      },
      {
        navn: "KRÅKENES",
        kommune: "KINN",
        fylke: "Vestland",
        totalEi: 359.4,
        gustMax: 39.1,
        tempMin: 10.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 39.1 m/s."
      },
      {
        navn: "ØRSTA-VOLDA LH - HELGEHORNET",
        kommune: "ØRSTA",
        fylke: "Møre og Romsdal",
        totalEi: 353.8,
        gustMax: 33.6,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 33.6 m/s."
      },
      {
        navn: "LAKSELV LH - NJEAIDDAN",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 346.1,
        gustMax: 25.7,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 49 EI per dag. Vindkast opp til 25.7 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W45",
    uke: "Uke 45",
    periode: "02.11 - 08.11.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 276.1,
    versteStasjon: "NARVIK - FAGERNESFJELLET",
    versteStasjonKommune: "NARVIK",
    versteStasjonFylke: "Nordland",
    versteStasjonScore: 514.4,
    dominerendeVaertype: "Sterk vind, mye nedbor, temperaturer naer frysepunktet",
    oppsummering: "Uke 45 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 276.1 poeng. Troms (250.5) og Nordland (246.4) fulgte paa de neste plassene. NARVIK - FAGERNESFJELLET i Nordland ble ukens verste stasjon med 514.4 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 276.1, "Troms": 250.5, "Nordland": 246.4, "Trøndelag": 168.4, "Møre og Romsdal": 154.5, "Vestland": 146.1, "Rogaland": 136.9, "Agder": 146.3, "Telemark": 147.2, "Vestfold": 0.0, "Buskerud": 151.2, "Innlandet": 168.1, "Akershus": 0.0, "Østfold": 155.0, "Oslo": 147.7 },
    fylkerDagForDag: {
      "Finnmark": [34.8, 38.1, 45.4, 43.2, 39.4, 38.3, 36.9],
      "Troms": [34.3, 33.0, 41.0, 37.0, 32.6, 37.5, 35.1],
      "Nordland": [34.1, 31.5, 39.7, 34.8, 31.1, 37.1, 38.1],
      "Trøndelag": [24.0, 24.7, 25.1, 23.6, 22.0, 25.3, 23.7],
      "Møre og Romsdal": [23.1, 22.4, 22.7, 22.3, 21.5, 21.2, 21.3],
      "Vestland": [20.7, 20.0, 21.1, 21.5, 21.6, 20.2, 21.0],
      "Rogaland": [19.6, 19.1, 19.9, 20.0, 19.5, 18.6, 20.2],
      "Agder": [19.8, 20.5, 20.4, 20.2, 21.0, 21.6, 22.8],
      "Telemark": [20.0, 20.0, 20.0, 20.3, 21.4, 22.5, 23.0],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [19.9, 20.8, 21.2, 21.3, 22.3, 22.7, 23.0],
      "Innlandet": [23.1, 23.3, 22.9, 22.9, 24.3, 25.6, 26.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [20.1, 21.8, 21.3, 22.6, 22.5, 23.6, 23.1],
      "Oslo": [23.0, 20.8, 19.9, 20.5, 21.1, 21.3, 21.1],
    },
    dagLabels: ["Man 02", "Tir 03", "Ons 04", "Tor 05", "Fre 06", "Lør 07", "Søn 08"],
    toppStasjoner: [
      {
        navn: "NARVIK - FAGERNESFJELLET",
        kommune: "NARVIK",
        fylke: "Nordland",
        totalEi: 514.4,
        gustMax: 41.1,
        tempMin: -3.8,
        beskrivelse: "Ekstremt vaer hele uken med snitt 73 EI per dag. Vindkast opp til 41.1 m/s."
      },
      {
        navn: "E69 NORDKAPP",
        kommune: "NORDKAPP",
        fylke: "Finnmark",
        totalEi: 475.4,
        gustMax: 0,
        tempMin: 0.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 68 EI per dag. Totalt 192.3 mm nedbor."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 465.8,
        gustMax: 41.2,
        tempMin: -0.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 67 EI per dag. Vindkast opp til 41.2 m/s."
      },
      {
        navn: "HAMMERFEST LH - BOAZOVARRI",
        kommune: "HAMMERFEST",
        fylke: "Finnmark",
        totalEi: 465.6,
        gustMax: 38.3,
        tempMin: 0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 67 EI per dag. Vindkast opp til 38.3 m/s."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 457.1,
        gustMax: 33.2,
        tempMin: -4.2,
        beskrivelse: "Ekstremt vaer hele uken med snitt 65 EI per dag. Vindkast opp til 33.2 m/s."
      },
    ]
  },
  {
    ukeId: "2026-W46",
    uke: "Uke 46",
    periode: "09.11 - 15.11.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 255.2,
    versteStasjon: "E69 NORDKAPP",
    versteStasjonKommune: "NORDKAPP",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 382.4,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 46 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 255.2 poeng. Nordland (242.7) og Troms (232.8) fulgte paa de neste plassene. E69 NORDKAPP i Finnmark ble ukens verste stasjon med 382.4 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 255.2, "Troms": 232.8, "Nordland": 242.7, "Trøndelag": 210.2, "Møre og Romsdal": 222.0, "Vestland": 202.0, "Rogaland": 179.8, "Agder": 183.8, "Telemark": 188.9, "Vestfold": 0.0, "Buskerud": 187.1, "Innlandet": 205.6, "Akershus": 0.0, "Østfold": 189.8, "Oslo": 188.5 },
    fylkerDagForDag: {
      "Finnmark": [40.7, 38.1, 33.7, 32.7, 33.6, 40.0, 36.4],
      "Troms": [41.3, 34.4, 29.9, 30.1, 32.5, 30.7, 33.9],
      "Nordland": [40.0, 33.9, 32.1, 32.4, 30.1, 32.1, 42.1],
      "Trøndelag": [24.8, 27.6, 29.6, 31.8, 31.5, 30.7, 34.2],
      "Møre og Romsdal": [22.8, 27.4, 29.7, 31.5, 33.0, 37.8, 39.8],
      "Vestland": [22.1, 24.5, 27.8, 30.5, 27.3, 32.5, 37.3],
      "Rogaland": [20.4, 21.7, 24.8, 28.7, 26.6, 27.8, 29.8],
      "Agder": [23.2, 22.9, 25.1, 31.9, 25.7, 27.4, 27.6],
      "Telemark": [29.2, 23.0, 29.0, 32.2, 28.3, 23.4, 23.8],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [24.1, 23.3, 25.5, 36.4, 29.5, 24.4, 23.9],
      "Innlandet": [26.4, 26.6, 27.8, 34.2, 31.8, 28.8, 30.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [25.9, 21.1, 25.4, 34.7, 32.2, 24.7, 25.8],
      "Oslo": [24.6, 21.6, 22.1, 41.5, 30.4, 24.8, 23.5],
    },
    dagLabels: ["Man 09", "Tir 10", "Ons 11", "Tor 12", "Fre 13", "Lør 14", "Søn 15"],
    toppStasjoner: [
      {
        navn: "E69 NORDKAPP",
        kommune: "NORDKAPP",
        fylke: "Finnmark",
        totalEi: 382.4,
        gustMax: 0,
        tempMin: -4.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 55 EI per dag. Totalt 165.7 mm nedbor."
      },
      {
        navn: "SØMNA - KVALØYFJELLET",
        kommune: "SØMNA",
        fylke: "Nordland",
        totalEi: 368.8,
        gustMax: 38.5,
        tempMin: -1.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag. Vindkast opp til 38.5 m/s."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 360.6,
        gustMax: 44.2,
        tempMin: -10.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 44.2 m/s. Kulde ned til -10.9C."
      },
      {
        navn: "TRYSIL - NORDRE KANKEN",
        kommune: "TRYSIL",
        fylke: "Innlandet",
        totalEi: 360.3,
        gustMax: 28.1,
        tempMin: -6.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 28.1 m/s. Kulde ned til -6.2C."
      },
      {
        navn: "KISTEFJELL",
        kommune: "SENJA",
        fylke: "Troms",
        totalEi: 357.8,
        gustMax: 38.7,
        tempMin: -10.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 51 EI per dag. Vindkast opp til 38.7 m/s. Kulde ned til -10.3C."
      },
    ]
  },
  {
    ukeId: "2026-W47",
    uke: "Uke 47",
    periode: "16.11 - 22.11.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 242.8,
    versteStasjon: "SNØHEIM",
    versteStasjonKommune: "DOVRE",
    versteStasjonFylke: "Innlandet",
    versteStasjonScore: 381.2,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 47 ble preget av hardt vaer i Finnmark som vant med 242.8 poeng. Nordland (224.3) og Troms (221.3) fulgte paa de neste plassene. SNØHEIM i Innlandet ble ukens verste stasjon med 381.2 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 242.8, "Troms": 221.3, "Nordland": 224.3, "Trøndelag": 210.1, "Møre og Romsdal": 220.1, "Vestland": 193.3, "Rogaland": 171.2, "Agder": 186.3, "Telemark": 165.6, "Vestfold": 0.0, "Buskerud": 170.0, "Innlandet": 205.1, "Akershus": 0.0, "Østfold": 177.6, "Oslo": 153.1 },
    fylkerDagForDag: {
      "Finnmark": [33.2, 32.2, 39.9, 33.4, 29.8, 34.0, 40.3],
      "Troms": [29.9, 32.0, 31.9, 30.7, 26.9, 34.1, 35.8],
      "Nordland": [36.1, 33.1, 32.1, 28.3, 28.4, 33.0, 33.3],
      "Trøndelag": [31.6, 27.7, 28.2, 28.7, 31.0, 32.8, 30.1],
      "Møre og Romsdal": [32.8, 28.8, 27.7, 29.0, 33.7, 37.3, 30.8],
      "Vestland": [30.5, 26.1, 26.4, 27.1, 27.8, 28.5, 26.9],
      "Rogaland": [25.4, 23.7, 23.4, 24.0, 25.5, 25.2, 24.0],
      "Agder": [26.5, 27.2, 26.8, 26.3, 27.5, 26.5, 25.5],
      "Telemark": [22.4, 22.8, 24.6, 24.6, 24.6, 23.8, 22.8],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [22.6, 24.0, 25.3, 25.4, 24.8, 24.4, 23.5],
      "Innlandet": [27.9, 28.3, 31.1, 30.1, 29.6, 29.1, 29.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [26.7, 26.3, 26.2, 24.4, 24.8, 24.4, 24.8],
      "Oslo": [22.6, 21.6, 21.9, 21.9, 21.7, 21.7, 21.7],
    },
    dagLabels: ["Man 16", "Tir 17", "Ons 18", "Tor 19", "Fre 20", "Lør 21", "Søn 22"],
    toppStasjoner: [
      {
        navn: "SNØHEIM",
        kommune: "DOVRE",
        fylke: "Innlandet",
        totalEi: 381.2,
        gustMax: 24.8,
        tempMin: -11.1,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Kulde ned til -11.1C."
      },
      {
        navn: "E69 NORDKAPP",
        kommune: "NORDKAPP",
        fylke: "Finnmark",
        totalEi: 380.9,
        gustMax: 0,
        tempMin: -1.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Totalt 51.4 mm nedbor."
      },
      {
        navn: "TRYSIL - NORDRE KANKEN",
        kommune: "TRYSIL",
        fylke: "Innlandet",
        totalEi: 376.9,
        gustMax: 25.0,
        tempMin: -8.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Kulde ned til -8.7C."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 367.8,
        gustMax: 29.8,
        tempMin: -3.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag. Vindkast opp til 29.8 m/s."
      },
      {
        navn: "HONNEGRASNUTEN",
        kommune: "VINJE",
        fylke: "Telemark",
        totalEi: 362.0,
        gustMax: 26.9,
        tempMin: -8.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 26.9 m/s. Kulde ned til -8.6C."
      },
    ]
  },
  {
    ukeId: "2026-W48",
    uke: "Uke 48",
    periode: "23.11 - 29.11.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 256.1,
    versteStasjon: "VARDØ LUFTHAVN - DOMEN",
    versteStasjonKommune: "VARDØ",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 392.9,
    dominerendeVaertype: "Sterk vind, vedvarende kulde",
    oppsummering: "Uke 48 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 256.1 poeng. Innlandet (223.8) og Nordland (221.6) fulgte paa de neste plassene. VARDØ LUFTHAVN - DOMEN i Finnmark ble ukens verste stasjon med 392.9 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 256.1, "Troms": 221.2, "Nordland": 221.6, "Trøndelag": 215.8, "Møre og Romsdal": 193.0, "Vestland": 195.2, "Rogaland": 188.1, "Agder": 217.0, "Telemark": 193.9, "Vestfold": 0.0, "Buskerud": 192.3, "Innlandet": 223.8, "Akershus": 0.0, "Østfold": 190.1, "Oslo": 168.9 },
    fylkerDagForDag: {
      "Finnmark": [34.5, 37.3, 44.0, 38.4, 32.6, 35.0, 34.3],
      "Troms": [30.9, 31.8, 34.5, 27.3, 31.8, 33.3, 31.6],
      "Nordland": [29.2, 31.2, 30.7, 30.7, 33.2, 34.0, 32.6],
      "Trøndelag": [28.1, 30.8, 32.4, 32.3, 32.9, 29.2, 30.1],
      "Møre og Romsdal": [27.3, 28.4, 29.0, 28.3, 28.0, 26.4, 25.6],
      "Vestland": [26.6, 27.5, 28.1, 28.1, 28.9, 26.7, 29.3],
      "Rogaland": [24.9, 26.2, 27.0, 25.8, 28.4, 26.9, 28.9],
      "Agder": [27.7, 29.3, 30.0, 28.5, 29.8, 34.3, 37.4],
      "Telemark": [23.9, 25.0, 26.1, 26.5, 27.1, 29.8, 35.5],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [25.1, 27.0, 27.2, 28.6, 27.7, 25.4, 31.3],
      "Innlandet": [29.5, 31.9, 33.2, 33.6, 33.6, 30.0, 32.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [25.5, 26.5, 26.4, 28.0, 27.6, 25.4, 30.7],
      "Oslo": [21.9, 22.5, 22.7, 23.3, 23.4, 21.7, 33.4],
    },
    dagLabels: ["Man 23", "Tir 24", "Ons 25", "Tor 26", "Fre 27", "Lør 28", "Søn 29"],
    toppStasjoner: [
      {
        navn: "VARDØ LUFTHAVN - DOMEN",
        kommune: "VARDØ",
        fylke: "Finnmark",
        totalEi: 392.9,
        gustMax: 33.1,
        tempMin: 0,
        beskrivelse: "Jevnt daarlig vaer med snitt 56 EI per dag. Vindkast opp til 33.1 m/s."
      },
      {
        navn: "MEHAMN LUFTHAVN",
        kommune: "GAMVIK",
        fylke: "Finnmark",
        totalEi: 372.5,
        gustMax: 23.8,
        tempMin: -3.5,
        beskrivelse: "Jevnt daarlig vaer med snitt 53 EI per dag."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 366.2,
        gustMax: 28.7,
        tempMin: -4.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 28.7 m/s."
      },
      {
        navn: "MIDTSTOVA",
        kommune: "ULVIK",
        fylke: "Vestland",
        totalEi: 362.3,
        gustMax: 27.9,
        tempMin: -10.0,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 27.9 m/s. Kulde ned til -10.0C."
      },
      {
        navn: "FOLGEFONNA SKISENTER TOPP",
        kommune: "ULLENSVANG",
        fylke: "Vestland",
        totalEi: 361.9,
        gustMax: 44.9,
        tempMin: -6.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 52 EI per dag. Vindkast opp til 44.9 m/s. Kulde ned til -6.4C."
      },
    ]
  },
  {
    ukeId: "2026-W49",
    uke: "Uke 49",
    periode: "30.11 - 06.12.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 243.0,
    versteStasjon: "JUVVASSHØE",
    versteStasjonKommune: "LOM",
    versteStasjonFylke: "Innlandet",
    versteStasjonScore: 465.5,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 49 ble preget av hardt vaer i Finnmark som vant med 243.0 poeng. Nordland (241.5) og Troms (228.1) fulgte paa de neste plassene. JUVVASSHØE i Innlandet ble ukens verste stasjon med 465.5 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 243.0, "Troms": 228.1, "Nordland": 241.5, "Trøndelag": 194.3, "Møre og Romsdal": 189.4, "Vestland": 181.8, "Rogaland": 159.0, "Agder": 177.6, "Telemark": 166.3, "Vestfold": 0.0, "Buskerud": 167.8, "Innlandet": 188.9, "Akershus": 0.0, "Østfold": 171.9, "Oslo": 180.2 },
    fylkerDagForDag: {
      "Finnmark": [34.6, 33.7, 38.6, 30.5, 36.9, 33.3, 35.4],
      "Troms": [31.6, 31.8, 31.2, 28.8, 38.5, 32.5, 33.7],
      "Nordland": [30.4, 30.8, 29.8, 32.4, 44.4, 36.6, 37.1],
      "Trøndelag": [25.9, 25.8, 21.0, 29.3, 27.5, 29.9, 34.9],
      "Møre og Romsdal": [25.7, 20.7, 25.1, 30.7, 26.3, 30.9, 30.0],
      "Vestland": [28.6, 23.4, 21.8, 26.3, 25.0, 29.5, 27.2],
      "Rogaland": [27.3, 22.6, 21.6, 20.3, 20.2, 24.9, 22.1],
      "Agder": [32.7, 25.3, 22.4, 23.5, 22.4, 26.2, 25.1],
      "Telemark": [33.3, 23.6, 20.7, 22.9, 20.2, 24.2, 21.4],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [30.3, 23.7, 19.3, 23.7, 21.1, 24.4, 25.3],
      "Innlandet": [29.7, 25.6, 23.3, 27.9, 24.9, 28.3, 29.2],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [32.6, 26.6, 23.7, 21.6, 21.6, 24.1, 21.7],
      "Oslo": [34.7, 30.3, 24.5, 22.9, 20.0, 23.9, 23.9],
    },
    dagLabels: ["Man 30", "Tir 01", "Ons 02", "Tor 03", "Fre 04", "Lør 05", "Søn 06"],
    toppStasjoner: [
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 465.5,
        gustMax: 43.6,
        tempMin: -7.1,
        beskrivelse: "Ekstremt vaer hele uken med snitt 66 EI per dag. Vindkast opp til 43.6 m/s. Kulde ned til -7.1C."
      },
      {
        navn: "HASVIK - SLUSKFJELLET",
        kommune: "HASVIK",
        fylke: "Finnmark",
        totalEi: 439.4,
        gustMax: 33.1,
        tempMin: -4.7,
        beskrivelse: "Ekstremt vaer hele uken med snitt 63 EI per dag. Vindkast opp til 33.1 m/s."
      },
      {
        navn: "TRYSIL - NORDRE KANKEN",
        kommune: "TRYSIL",
        fylke: "Innlandet",
        totalEi: 420.7,
        gustMax: 26.5,
        tempMin: -6.8,
        beskrivelse: "Ekstremt vaer hele uken med snitt 60 EI per dag. Vindkast opp til 26.5 m/s. Kulde ned til -6.8C."
      },
      {
        navn: "KRÅKENES",
        kommune: "KINN",
        fylke: "Vestland",
        totalEi: 402.4,
        gustMax: 34.7,
        tempMin: 5.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 34.7 m/s."
      },
      {
        navn: "JUVFLYE - KLIMAPARK 2469",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 401.6,
        gustMax: 33.9,
        tempMin: -6.4,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 33.9 m/s. Kulde ned til -6.4C."
      },
    ]
  },
  {
    ukeId: "2026-W50",
    uke: "Uke 50",
    periode: "07.12 - 13.12.2026",
    versteFylke: "Nordland",
    versteFylkeScore: 256.5,
    versteStasjon: "E6 KRÅKMOFJELLET",
    versteStasjonKommune: "SØRFOLD",
    versteStasjonFylke: "Nordland",
    versteStasjonScore: 645.3,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 50 ble preget av ekstremt vaer i Nordland som tok ukesseieren med 256.5 poeng. Finnmark (250.4) og Troms (247.6) fulgte paa de neste plassene. E6 KRÅKMOFJELLET i Nordland ble ukens verste stasjon med 645.3 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 250.4, "Troms": 247.6, "Nordland": 256.5, "Trøndelag": 236.3, "Møre og Romsdal": 233.3, "Vestland": 203.6, "Rogaland": 188.3, "Agder": 198.4, "Telemark": 181.8, "Vestfold": 0.0, "Buskerud": 183.9, "Innlandet": 214.2, "Akershus": 0.0, "Østfold": 189.4, "Oslo": 170.9 },
    fylkerDagForDag: {
      "Finnmark": [32.1, 32.1, 35.1, 38.8, 34.0, 35.7, 42.6],
      "Troms": [36.7, 36.2, 35.5, 34.6, 31.1, 34.9, 38.6],
      "Nordland": [42.7, 37.7, 37.7, 37.5, 30.7, 33.3, 36.9],
      "Trøndelag": [35.0, 35.1, 33.0, 40.5, 29.2, 29.2, 34.3],
      "Møre og Romsdal": [33.0, 33.1, 33.2, 40.9, 33.4, 30.1, 29.6],
      "Vestland": [27.5, 27.3, 31.7, 29.9, 30.6, 25.7, 30.9],
      "Rogaland": [22.7, 25.2, 29.6, 27.0, 29.1, 24.4, 30.3],
      "Agder": [24.3, 24.9, 33.9, 28.6, 26.8, 28.9, 31.0],
      "Telemark": [22.7, 22.6, 29.8, 27.6, 25.6, 26.5, 27.0],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [24.0, 23.8, 28.7, 26.2, 26.4, 26.3, 28.5],
      "Innlandet": [29.6, 29.8, 29.1, 31.9, 31.5, 28.8, 33.5],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [23.5, 23.6, 31.7, 27.0, 27.0, 26.9, 29.7],
      "Oslo": [23.6, 22.9, 31.6, 23.2, 23.5, 22.3, 23.8],
    },
    dagLabels: ["Man 07", "Tir 08", "Ons 09", "Tor 10", "Fre 11", "Lør 12", "Søn 13"],
    toppStasjoner: [
      {
        navn: "E6 KRÅKMOFJELLET",
        kommune: "SØRFOLD",
        fylke: "Nordland",
        totalEi: 645.3,
        gustMax: 0,
        tempMin: -7.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 92 EI per dag. Totalt 36.3 mm nedbor. Kulde ned til -7.5C."
      },
      {
        navn: "GJEMNES - REINSFJELLET",
        kommune: "GJEMNES",
        fylke: "Møre og Romsdal",
        totalEi: 403.8,
        gustMax: 36.6,
        tempMin: -7.2,
        beskrivelse: "Jevnt daarlig vaer med snitt 58 EI per dag. Vindkast opp til 36.6 m/s. Kulde ned til -7.2C."
      },
      {
        navn: "RIHPOJAVRI",
        kommune: "STORFJORD",
        fylke: "Troms",
        totalEi: 401.8,
        gustMax: 26.4,
        tempMin: -9.7,
        beskrivelse: "Jevnt daarlig vaer med snitt 57 EI per dag. Vindkast opp til 26.4 m/s. Kulde ned til -9.7C."
      },
      {
        navn: "SÆTERTINDEN VED TJELDSUNDET",
        kommune: "TJELDSUND",
        fylke: "Troms",
        totalEi: 394.1,
        gustMax: 33.4,
        tempMin: -13.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 56 EI per dag. Vindkast opp til 33.4 m/s. Kulde ned til -13.6C."
      },
      {
        navn: "SNØHEIM",
        kommune: "DOVRE",
        fylke: "Innlandet",
        totalEi: 392.4,
        gustMax: 30.3,
        tempMin: -12.1,
        beskrivelse: "Jevnt daarlig vaer med snitt 56 EI per dag. Vindkast opp til 30.3 m/s. Kulde ned til -12.1C."
      },
    ]
  },
  {
    ukeId: "2026-W51",
    uke: "Uke 51",
    periode: "14.12 - 20.12.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 282.0,
    versteStasjon: "RASSEGALVARRI",
    versteStasjonKommune: "KAUTOKEINO",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 464.7,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 51 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 282.0 poeng. Nordland (241.1) og Oslo (233.9) fulgte paa de neste plassene. RASSEGALVARRI i Finnmark ble ukens verste stasjon med 464.7 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 282.0, "Troms": 229.2, "Nordland": 241.1, "Trøndelag": 205.5, "Møre og Romsdal": 190.5, "Vestland": 201.5, "Rogaland": 185.0, "Agder": 225.4, "Telemark": 219.9, "Vestfold": 0.0, "Buskerud": 215.3, "Innlandet": 226.0, "Akershus": 0.0, "Østfold": 202.0, "Oslo": 233.9 },
    fylkerDagForDag: {
      "Finnmark": [41.2, 47.4, 38.9, 37.1, 38.5, 44.0, 34.9],
      "Troms": [36.0, 40.6, 31.1, 32.8, 30.6, 30.0, 28.1],
      "Nordland": [36.7, 42.4, 37.0, 34.6, 31.7, 31.2, 27.5],
      "Trøndelag": [33.0, 33.6, 32.0, 27.2, 28.9, 27.1, 23.7],
      "Møre og Romsdal": [29.1, 33.1, 33.1, 26.9, 25.5, 22.6, 20.2],
      "Vestland": [31.4, 31.9, 32.5, 28.8, 28.4, 25.7, 22.8],
      "Rogaland": [30.5, 26.2, 24.8, 26.0, 27.9, 27.7, 21.9],
      "Agder": [30.5, 30.6, 31.5, 30.9, 37.0, 33.2, 31.7],
      "Telemark": [29.2, 30.4, 31.1, 27.6, 33.0, 38.6, 30.0],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [29.3, 30.5, 31.1, 27.2, 31.5, 34.9, 30.8],
      "Innlandet": [34.7, 33.1, 31.9, 28.0, 31.2, 35.0, 32.1],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [28.1, 37.3, 27.0, 25.1, 29.3, 30.4, 24.8],
      "Oslo": [24.1, 32.7, 35.6, 30.6, 36.1, 40.3, 34.5],
    },
    dagLabels: ["Man 14", "Tir 15", "Ons 16", "Tor 17", "Fre 18", "Lør 19", "Søn 20"],
    toppStasjoner: [
      {
        navn: "RASSEGALVARRI",
        kommune: "KAUTOKEINO",
        fylke: "Finnmark",
        totalEi: 464.7,
        gustMax: 47.6,
        tempMin: -19.0,
        beskrivelse: "Ekstremt vaer hele uken med snitt 66 EI per dag. Vindkast opp til 47.6 m/s. Kulde ned til -19.0C."
      },
      {
        navn: "ROGNSUNDET",
        kommune: "ALTA",
        fylke: "Finnmark",
        totalEi: 437.0,
        gustMax: 24.7,
        tempMin: -7.1,
        beskrivelse: "Ekstremt vaer hele uken med snitt 62 EI per dag. Kulde ned til -7.1C."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 429.4,
        gustMax: 31.7,
        tempMin: -10.5,
        beskrivelse: "Ekstremt vaer hele uken med snitt 61 EI per dag. Vindkast opp til 31.7 m/s. Kulde ned til -10.5C."
      },
      {
        navn: "E6 KRÅKMOFJELLET",
        kommune: "SØRFOLD",
        fylke: "Nordland",
        totalEi: 420.4,
        gustMax: 0,
        tempMin: -10.2,
        beskrivelse: "Ekstremt vaer hele uken med snitt 60 EI per dag. Kulde ned til -10.2C."
      },
      {
        navn: "BANAK",
        kommune: "PORSANGER",
        fylke: "Finnmark",
        totalEi: 403.4,
        gustMax: 30.5,
        tempMin: -14.6,
        beskrivelse: "Jevnt daarlig vaer med snitt 58 EI per dag. Vindkast opp til 30.5 m/s. Kulde ned til -14.6C."
      },
    ]
  },
  {
    ukeId: "2026-W52",
    uke: "Uke 52",
    periode: "21.12 - 27.12.2026",
    versteFylke: "Finnmark",
    versteFylkeScore: 253.0,
    versteStasjon: "RASSEGALVARRI",
    versteStasjonKommune: "KAUTOKEINO",
    versteStasjonFylke: "Finnmark",
    versteStasjonScore: 423.7,
    dominerendeVaertype: "Sterk vind, mye nedbor, vedvarende kulde",
    oppsummering: "Uke 52 ble preget av ekstremt vaer i Finnmark som tok ukesseieren med 253.0 poeng. Nordland (235.2) og Oslo (220.2) fulgte paa de neste plassene. RASSEGALVARRI i Finnmark ble ukens verste stasjon med 423.7 sammenlagt EI.",
    fylkerTotal: { "Finnmark": 253.0, "Troms": 214.6, "Nordland": 235.2, "Trøndelag": 195.8, "Møre og Romsdal": 183.1, "Vestland": 200.3, "Rogaland": 180.8, "Agder": 202.1, "Telemark": 189.6, "Vestfold": 0.0, "Buskerud": 195.1, "Innlandet": 208.1, "Akershus": 0.0, "Østfold": 172.1, "Oslo": 220.2 },
    fylkerDagForDag: {
      "Finnmark": [36.3, 37.0, 36.6, 33.3, 38.6, 31.9, 39.3],
      "Troms": [31.2, 30.2, 30.6, 29.6, 31.6, 29.1, 32.3],
      "Nordland": [32.4, 30.9, 33.5, 29.6, 36.4, 34.2, 38.2],
      "Trøndelag": [27.6, 27.8, 25.5, 24.0, 31.4, 27.8, 31.7],
      "Møre og Romsdal": [27.8, 26.4, 24.5, 21.3, 27.8, 25.4, 29.9],
      "Vestland": [27.3, 27.7, 27.3, 25.3, 28.4, 32.2, 32.1],
      "Rogaland": [22.8, 25.9, 26.0, 24.5, 24.0, 28.5, 29.1],
      "Agder": [27.3, 28.4, 29.7, 29.0, 28.1, 29.8, 29.8],
      "Telemark": [26.4, 28.8, 28.1, 27.2, 26.2, 26.9, 26.0],
      "Vestfold": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Buskerud": [26.3, 30.5, 29.1, 26.9, 27.6, 27.4, 27.3],
      "Innlandet": [27.0, 29.7, 31.2, 27.5, 30.8, 29.9, 32.0],
      "Akershus": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
      "Østfold": [24.0, 24.0, 25.8, 22.6, 25.7, 25.4, 24.6],
      "Oslo": [27.0, 32.8, 32.7, 31.7, 32.8, 31.1, 32.1],
    },
    dagLabels: ["Man 21", "Tir 22", "Ons 23", "Tor 24", "Fre 25", "Lør 26", "Søn 27"],
    toppStasjoner: [
      {
        navn: "RASSEGALVARRI",
        kommune: "KAUTOKEINO",
        fylke: "Finnmark",
        totalEi: 423.7,
        gustMax: 51.3,
        tempMin: -8.2,
        beskrivelse: "Ekstremt vaer hele uken med snitt 61 EI per dag. Vindkast opp til 51.3 m/s. Kulde ned til -8.2C."
      },
      {
        navn: "JUVVASSHØE",
        kommune: "LOM",
        fylke: "Innlandet",
        totalEi: 390.6,
        gustMax: 37.7,
        tempMin: -7.3,
        beskrivelse: "Jevnt daarlig vaer med snitt 56 EI per dag. Vindkast opp til 37.7 m/s. Kulde ned til -7.3C."
      },
      {
        navn: "KLEVAVATNET",
        kommune: "AURLAND",
        fylke: "Vestland",
        totalEi: 381.9,
        gustMax: 17.7,
        tempMin: -0.9,
        beskrivelse: "Jevnt daarlig vaer med snitt 55 EI per dag. Totalt 38.8 mm nedbor."
      },
      {
        navn: "ISKORAS II",
        kommune: "KARASJOK",
        fylke: "Finnmark",
        totalEi: 381.4,
        gustMax: 24.0,
        tempMin: -8.1,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Kulde ned til -8.1C."
      },
      {
        navn: "NARVIK - FAGERNESFJELLET",
        kommune: "NARVIK",
        fylke: "Nordland",
        totalEi: 380.7,
        gustMax: 29.2,
        tempMin: -3.8,
        beskrivelse: "Jevnt daarlig vaer med snitt 54 EI per dag. Vindkast opp til 29.2 m/s."
      },
    ]
  },
];

export const SIST_FULLFORTE_UKE: ArkivUke | null = ARKIV.length ? ARKIV[ARKIV.length - 1] : null;

// ---- HJELPEFUNKSJONER ----

export function scoreColor(score: number): string {
  if (score > 50) return "#ff2d2d";
  if (score >= 30) return "#ffaa00";
  return "#d4c957";
}

export function scoreClass(score: number): string {
  if (score > 50) return "score-critical";
  if (score >= 30) return "score-warning";
  return "score-caution";
}

export function fmt(n: number): string {
  return n.toFixed(1);
}

export function fmtChange(n: number): string {
  return (n > 0 ? "+" : "") + n.toFixed(1);
}

export function posLabel(n: number): string {
  if (n > 0) return "\u25B2 " + n;
  if (n < 0) return "\u25BC " + Math.abs(n);
  return "\u2014";
}

export function posColor(n: number): string {
  if (n > 0) return "#00d4ff";
  if (n < 0) return "#ff2d2d";
  return "#4a6a8a";
}

export function sortedSammenlagt() {
  return [...FYLKER_SAMMENLAGT].sort((a, b) => b.total - a.total);
}

export function sortedIDag() {
  return [...FYLKER_SAMMENLAGT].sort((a, b) => b.iDag - a.iDag);
}

export function sortedDagForDag() {
  return [...FYLKER_DAG_FOR_DAG].sort((a, b) => {
    const sumA = a.dager.reduce((s: number, v: number) => s + v, 0);
    const sumB = b.dager.reduce((s: number, v: number) => s + v, 0);
    return sumB - sumA;
  });
}
