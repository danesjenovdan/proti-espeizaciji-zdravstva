/*
  PODATKI KAMPANJE
  To je edina datoteka, ki jo je treba urejati med kampanjo.
  Po spremembi shrani in osveži stran.
*/
window.KAMPANJA = {
  // Povezava do podpisne liste (PDF).
  // Če je prazno, stran pokaže "Podpisna lista bo objavljena kmalu".
  obrazecUrl: "assets/obrazec/podpisna-lista-zdiupz-b.pdf",

  // Zadnji dan zbiranja podpisov (LLLL-MM-DD).
  rok: "2026-12-17",

  // Ura, do katere morajo biti podpisi vloženi v državni zbor.
  rokUra: "16",

  // Cilj prve faze.
  ciljPodpisov: 2500,

  // Trenutno število zbranih podpisov. Pusti null, če števca ne želiš prikazati.
  zbranihPodpisov: null,

  // Naslov za pošiljanje obrazcev po pošti. Pusti prazno, če pošiljanje ni mogoče.
  naslovZaPosto: "",

  // Kontakt v nogi strani.
  kontakt: "info@glas-ljudstva.si",

  // ZBIRNA MESTA
  // Vsako mesto je ena vrstica v preglednici in ena oznaka na zemljevidu.
  // lat/lng sta koordinati (npr. iz Google Maps: desni klik na točko -> kopiraj koordinati).
  // Brez koordinat se mesto pokaže samo v preglednici.
  //
  // Primer:
  // {
  //   kraj: "Ljubljana",
  //   lokacija: "Ime prostora",
  //   naslov: "Ulica 1, 1000 Ljubljana",
  //   kdaj: "pon–pet 9.00–17.00",
  //   lat: 46.0511,
  //   lng: 14.5051,
  //   opomba: ""
  // },
  zbirnaMesta: [
    {
      kraj: "Ljubljana",
      lokacija: "Pritličje",
      naslov: "Mestni trg 2, 1000 Ljubljana",
      kdaj: "",
      lat: 46.04972,
      lng: 14.50682
    },
    {
      kraj: "Ljubljana",
      lokacija: "Slovenska filantropija",
      naslov: "Cesta Dolomitskega odreda 11, 1000 Ljubljana",
      kdaj: "pon–pet 8.00–18.00",
      lat: 46.04031,
      lng: 14.46556
    },
    {
      kraj: "Maribor",
      lokacija: "Slovenska filantropija",
      naslov: "Kacova ulica 1, 2000 Maribor",
      kdaj: "pon–pet 10.00–18.00",
      lat: 46.55752,
      lng: 15.65405
    },
    {
      kraj: "Koper",
      lokacija: "Slovenska filantropija",
      naslov: "Gortanov trg 15, 6000 Koper",
      opomba: "Oddaja v nabiralnik",
      kdaj: "pon, sre–pet 7.00–15.00, tor 10.00–18.00",
      lat: 45.54596,
      lng: 13.72803
    }
  ]
};
