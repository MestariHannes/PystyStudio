/* Pysty Studio – kaikki hinnat ja valuuttakurssi yhdessä paikassa.
   Hinnat ovat euroja, alv 0 %. Tätä tiedostoa käyttävät sekä suomen- että englanninkielinen sivu.

   Sivujen HTML:ssä (index.html ja en/index.html) on samat hinnat näkyvinä teksteinä sitä varten,
   että sivu toimii myös ilman JavaScriptiä. Kun muutat hintaa, muuta se tähän ja päivitä myös
   näkyvät tekstit molempiin HTML-tiedostoihin. Ohje: README.md, kohta Hintojen muokkaus. */
window.PystyHinnat = {
  // Euroopan keskuspankin virallinen EUR/USD-viitekurssi (euro foreign exchange reference rates):
  // 1 € = usd dollaria, päivältä pvm. Päivitys: README.md, kohta Valuutta. Muuta vain nämä kaksi arvoa.
  kurssi: { usd: 1.1205, pvm: '2026-10-22' },

  alvPromille: 1255, // alv 25,5 %: hinta × 1,255

  // Portaittaiset palvelut: määrä (klippejä, mainoksia) → hinta €. Portaat näkyvät myös HTML:n data-portaat-kentässä.
  // 4 klippiä lisätty 28.10.2026 (Hanneksen päätös): pienille kanaville, 32,25 €/klippi, eli portaat pysyvät järjestyksessä.
  // Yli 24 klippiä lisätty 28.10.2026 (Hanneksen pyyntö): 24 klipin hinta + 25 € jokaisesta lisäklipistä (sama kuin Lisäklippi).
  // Joka määrä 29.10.2026 (Hanneksen päätökset): kaikki vivut yhden välein. Klippaamo 1–64 (alkaa 1 klipistä:
  // 1 = 39 €, 2 = 69 €, 3 = 99 €), kertaerä 1–50, AI-mainokset 1–20 (1 = 150 €), Arkisto 10–50 ja klippitilin julkaisut 8–30.
  // Arkisto ja klippitili alkavat 1:stä 29.10.2026 (Hanneksen päätökset): Arkisto 1 klippi = 49 € (tasaisesti 10 klipin
  // 249 €:oon) ja klippitilin hoito 1 julkaisu = 49/59/69 €/kk (tasaisesti 8 julkaisun 99/119/139 €:oon).
  // Hyväksytyt portaat ovat ennallaan. Välimäärien hinta on tasaisesti portaiden välistä euroon pyöristettynä,
  // ja viimeisen portaan jälkeen 25 € jokaisesta lisäklipistä (kertaerä yli 8).
  // UUSI KLIPPAAMON HINTA 11.12.2026 (Hanneksen päätös): perushinta 20 klippiä = 250 €/kk (12,50 €/klippi), kuten Aleksilla.
  // Portaat 1 = 29, 4 = 69, 8 = 119, 12 = 169, 16 = 210, 20 = 250 €; välimäärät tasaisesti euroon pyöristettynä
  // (esim. 9 klippiä 132 €) ja yli 20 klipin 10 € jokaisesta lisäklipistä (64 klippiä 690 €). Vanhat hinnat: git-historia.
  klippaamo: {
    1: 29, 2: 42, 3: 56, 4: 69, 5: 82, 6: 94, 7: 107, 8: 119, 9: 132, 10: 144,
    11: 157, 12: 169, 13: 179, 14: 190, 15: 200, 16: 210, 17: 220, 18: 230, 19: 240, 20: 250,
    21: 260, 22: 270, 23: 280, 24: 290, 25: 300, 26: 310, 27: 320, 28: 330, 29: 340, 30: 350,
    31: 360, 32: 370, 33: 380, 34: 390, 35: 400, 36: 410, 37: 420, 38: 430, 39: 440, 40: 450,
    41: 460, 42: 470, 43: 480, 44: 490, 45: 500, 46: 510, 47: 520, 48: 530, 49: 540, 50: 550,
    51: 560, 52: 570, 53: 580, 54: 590, 55: 600, 56: 610, 57: 620, 58: 630, 59: 640, 60: 650,
    61: 660, 62: 670, 63: 680, 64: 690
  },
  kertaera: {
    1: 49, 2: 82, 3: 116, 4: 149, 5: 174, 6: 199, 7: 234, 8: 269, 9: 294, 10: 319,
    11: 344, 12: 369, 13: 394, 14: 419, 15: 444, 16: 469, 17: 494, 18: 519, 19: 544, 20: 569,
    21: 594, 22: 619, 23: 644, 24: 669, 25: 694, 26: 719, 27: 744, 28: 769, 29: 794, 30: 819,
    31: 844, 32: 869, 33: 894, 34: 919, 35: 944, 36: 969, 37: 994, 38: 1019, 39: 1044, 40: 1069,
    41: 1094, 42: 1119, 43: 1144, 44: 1169, 45: 1194, 46: 1219, 47: 1244, 48: 1269, 49: 1294, 50: 1319
  },
  // AI-mainokset alkavat 1 mainoksesta 29.10.2026 (Hanneksen päätös): 60 €/mainos alaspäin, 1 = 150 €.
  aiMainos: {
    1: 150, 2: 210, 3: 270, 4: 330, 5: 390, 6: 450, 7: 510, 8: 570, 9: 630, 10: 690,
    11: 740, 12: 790, 13: 840, 14: 890, 15: 940, 16: 990, 17: 1040, 18: 1090, 19: 1140, 20: 1190
  },
  arkisto: {
    1: 49, 2: 71, 3: 93, 4: 116, 5: 138, 6: 160, 7: 182, 8: 205, 9: 227, 10: 249,
    11: 267, 12: 285, 13: 303, 14: 321, 15: 339, 16: 357, 17: 375, 18: 393, 19: 411, 20: 429,
    21: 445, 22: 461, 23: 477, 24: 493, 25: 510, 26: 526, 27: 542, 28: 558, 29: 574, 30: 590,
    31: 605, 32: 620, 33: 635, 34: 650, 35: 665, 36: 680, 37: 695, 38: 710, 39: 725, 40: 740,
    41: 755, 42: 770, 43: 785, 44: 800, 45: 815, 46: 830, 47: 845, 48: 860, 49: 875, 50: 890
  },

  // Klippitilin hoito: julkaisuja kuukaudessa → €/kk, kun alustoja on [1, 2, 3].
  tilinhoito: {
    1: [49, 59, 69], 2: [56, 68, 79], 3: [63, 76, 89], 4: [70, 85, 99],
    5: [78, 93, 109], 6: [85, 102, 119], 7: [92, 110, 129], 8: [99, 119, 139],
    9: [104, 127, 147], 10: [109, 134, 154], 11: [114, 142, 162], 12: [119, 149, 169],
    13: [123, 153, 173], 14: [127, 157, 177], 15: [130, 160, 180], 16: [134, 164, 184],
    17: [138, 168, 188], 18: [142, 172, 192], 19: [145, 175, 195], 20: [149, 179, 199],
    21: [152, 183, 204], 22: [155, 187, 209], 23: [158, 191, 214], 24: [161, 195, 219],
    25: [164, 199, 224], 26: [167, 203, 229], 27: [170, 207, 234], 28: [173, 211, 239],
    29: [176, 215, 244], 30: [179, 219, 249]
  },
  // Käyttöönotto (kertamaksu), kun alustoja on [1, 2, 3].
  tilinhoitoKayttoonotto: [99, 129, 149],

  // Kiinteät hinnat. HTML:ssä hinta on merkitty data-hinta="nimi".
  kiinteat: {
    kaikkiValmiina: 449,             // Klippitili Kaikki valmiina, €/kk (649 → 449 11.12.2026: 20 klippiä 250 € + 3 alustan hoito 199 €)
    kaikkiValmiinaKayttoonotto: 149, // sen käyttöönotto
    pystyPuhe: 290,
    lisaklippi: 10,                  // 25 → 10 11.12.2026 (sama kuin Klippaamon klippi yli 20)
    livestriimi: 269,
    traileri: 25,
    kommenttivastaus: 20,
    bestOf: 79,
    ennenJalkeen: 99,
    sponsori: 149,
    audiogrammi: 15,
    julkaisutekstit: 60,             // €/kk
    julkaisuPuolesta: 120,           // €/kk
    kuukausiraportti: 49,            // €/kk
    kansikuva: 10,
    pikkukuva: 49,
    englanninTekstitys: 5,           // + €/klippi
    vaakaversio: 10,                 // + €/klippi
    lisakorjaus: 15                  // €/klippi
  }
};
