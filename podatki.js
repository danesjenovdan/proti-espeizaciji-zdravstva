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
  ]
};
