# Design – Glas ljudstva: grafike in spletna stran kampanje

Oblikovni sistem, povzet po referenčni grafiki »ZMAGA SOLIDARNOSTI / PORAZ POHLEPA«
in razširjen za spletno stran »Ustavimo privatizacijo javnega zdravstva«.

Mere grafike in pisava naslovov so odčitane iz slike in so ocene.
Barvi logotipa in pisava napisa sta vzeti s strani glas-ljudstva.si.

## 1. Osnove

### Barve

| Vloga | Vrednost | Raba |
|---|---|---|
| Rdeča | `#ED1C24` | uradna rdeča iz logotipa; rdeče ploskve, poudarki, gumbi, ikone |
| Črna | `#111111` | črne ploskve, besedilo, obrobe, trde sence |
| Črna logotipa | `#231F20` | samo v logotipu |
| Bela | `#FFFFFF` | besedilo na barvi, ozadje, kartice |
| Topla siva | `#F3F1EE` | samo splet: ozadje sekcije z argumenti |
| Siva besedila | `#5A5654` | samo splet: drugotno besedilo (naslovi v preglednici) |

- Rdeča ploskev ima komaj opazen radialni preliv (sredina `#F5252E`, vogali `#DD151C`).
- Drugih barv ni. Izjema je rumeno opozorilo `#FFE98A` za predogled s primeri, ki ga obiskovalci ne vidijo.

### Tipografija

| Vloga | Pisava | Raba |
|---|---|---|
| Naslovi | **Anton** (nadomestno Impact) | samo velike črke, plakatne vrstice, naslovi, gumbi, datumi, številke |
| Besedilo | Helvetica / Arial (sistemska) | odstavki, preglednice, opombe |
| Napis logotipa | FreeSans Bold (nadomestno Helvetica Bold) | »GLAS« rdeče, »LJUDSTVA« črno, brez presledka |

- Naslovi nikoli v malih črkah in nikoli sredinsko poravnani.
- Besedilo je levo poravnano, 17 px, razmik vrstic 1,55.

### Trda senca

Zaščitni znak sistema je trda senca brez zabrisa, zamaknjena desno dol.

- Plakatne črke na rdeči: črna senca, 3–9 px glede na širino zaslona.
- Kartice in gumbi: `6px 6px 0`, črna na svetlem ozadju, bela ali rdeča na črnem.
- Na črni ploskvi plakatne črke nimajo sence.

### Logotip

- Znak: rdeča gora z valovi signala (`assets/logo/glas-ljudstva.svg`, vir glas-ljudstva.si).
- Vodoravna različica: znak + napis »GLASLJUDSTVA«.
- Vedno na beli podlagi.

## 2. Grafika za družbena omrežja

- Pokončen format 4:5 (1600 × 2000 px). Samo tipografija na barvnih ploskvah, brez slik in ikon.
- Tri vodoravne ploskve čez celotno širino:

| Ploskev | Višina | Ozadje | Vsebina |
|---|---|---|---|
| Zgornja | ~46 % | rdeča | prva trditev (pozitivni pol) |
| Srednja | ~46 % | črna | druga trditev (negativni pol) |
| Noga | ~8 % | bela | logotip, desno poravnan, širok ~34 % formata |

- Stranski rob ~7 % širine. Besedilo levo poravnano, natanko dve vrstici na ploskev.
- **Pravilo enake širine:** vrstici v isti ploskvi sta enako široki, zato je krajša beseda višja.
- Rdeča ploskev: obe vrstici beli s črno senco. Črna ploskev: prva vrstica rdeča, druga bela, brez sence.
- Besedilo je dvodelna antiteza iz največ štirih besed: nosilna beseda + samostalnik v rodilniku
  (»ZMAGA SOLIDARNOSTI / PORAZ POHLEPA«). Brez ločil, podnaslova, datuma in hashtagov.

## 3. Spletna stran

Stran je grafika, raztegnjena v zvitek: izmenjujejo se polne rdeče, črne in bele ploskve.

### Zgradba strani

| # | Sekcija | Ozadje | Vsebina |
|---|---|---|---|
| 1 | Glava (lepljiva) | bela, črna črta spodaj | logotip, navigacija, gumb »Oddaj podpis« |
| 2 | Naslovnica, zgoraj | rdeča | cel naslov v treh vrsticah: USTAVIMO / PRIVATIZACIJO / JAVNEGA ZDRAVSTVA + nalepki s sloganoma |
| 3 | Naslovnica, spodaj | črna | uvod, številke, glavni gumb |
| 4 | Kaj se je zgodilo | bela | odstavek + časovnica štirih datumov |
| 5 | Pasica s pozivom | črna | POTREBUJEMO 2.500 PODPISOV, povezava na sekcijo za podpis |
| 6 | Kaj se spreminja? | topla siva | šest ploščic z ikonami + rdeč preobrat »Drugačen je samo račun«, nato podnaslov »Kam gre denar« s primerjavo plača / s. p. in dvema sklepoma pod grafom (razlika pri enem delavcu, letni scenarij) |
| 8 | Pasica s trditvijo | črna | VEČINA ZDRAVNIKOV / BO POSTALA S. P.-jev |
| 9 | Šest razlogov proti | topla siva | kartice z ikonami |
| 10 | Slogan | rdeča | ZDRAVSTVO NI POSEL! |
| 11 | Oddaj podpis | črna | trije koraki, gumb do obrazca, opombe |
| 12 | Zbirna mesta | bela | zemljevid + preglednica |
| 13 | Zaključni poziv | rdeča | JAVNO ZDRAVSTVO PRIPADA LJUDEM + gumb |
| 14 | Noga | bela | »Pobudo organizira« + logotip, kontakt, viri |

### Slogani

| Slogan | Kje |
|---|---|
| Zdravnik ni podjetnik! | nalepka na naslovnici, oznaka nad naslovom |
| Zdravstvo ni posel! | nalepka na naslovnici, rdeča ploskev, oznaka nad naslovom |
| Večina zdravnikov bo postala s. p.-jev | črna ploskev v dveh vrsticah, »S. P.-jev« rdeče |
| Javno zdravstvo ni podjetje! | oznaka nad argumenti, naslov argumenta |
| Javno zdravstvo pripada ljudem. | zaključni poziv |

Slogan je kratka zanikana enačba (»X ni Y«) ali kratka trditev. Vedno v Antonu in velikih črkah.

### Plakatne vrstice

- Naslov strani je en stavek, zato stoji v enem bloku in eni barvi: tri bele vrstice s senco na rdeči ploskvi,
  po pravilu enake širine. Naslova ne delimo med ploskvi in ga ne barvamo dvobarvno.
- Dve barvi in dve ploskvi sta pridržani za antiteze, torej za dve ločeni trditvi (kot na grafiki).
- Širino izračuna skripta (`data-fit` na skupini, `.fit` na vrstici) in jo ob spremembi okna preračuna.
- Na telefonu vrstice zapolnijo celotno širino. Na namizju zavzamejo levo polovico, desno je vsebina.
- Slogana med sekcijami sta ena plakatna vrstica čez celotno širino.

### Gradniki

- **Gumb:** Anton, velike črke, 3 px obroba, trda senca. Ob prehodu z miško se dvigne, ob kliku pritisne.
  Glavni je rdeč z belim besedilom, na rdeči ploskvi pa bel s črnim besedilom.
- **Kartica:** bela, 3 px črna obroba, trda senca, brez zaobljenih vogalov.
- **Ikona argumenta:** rdeč kvadrat 68 px s črno obrobo, v njem bela črtna ikona
  (debelina 3,5, ostri spoji, brez polnila). Ena ikona na argument, brez okrasnih ikon drugje.
- **Številka koraka / datum:** Anton, rdeča, zelo velika.
- **Nalepka:** bel ali črn trak z napisom v Antonu, zasukan za 2–3°, s trdo senco. Samo na naslovnici in zemljevidu.
- **Oznaka nad naslovom:** majhen črn ali rdeč trak s sloganom.
- **Poudarek v besedilu:** krepko + rdeča podčrta, samo na črni podlagi.
- **Zemljevid:** sivinski, da rdeče oznake izstopajo; okvir kot kartica.
- **Ploščica »isto«:** bela, črna obroba, brez sence, črna črtna ikona in napis v Antonu. Šest enakih ploščic
  kaže, kaj ostane enako; rdeča kartica pod njimi pove, kaj se spremeni.
- **Velika številka:** Anton, 45–60 px, nad njo 6 px črta. Rdeča samo pri številki, ki je poanta.

### Prikaz podatkov

- En sam graf: dve vodoravni zloženi vrstici z istim seštevkom (strošek bolnišnice).
- Črna = kar ostane delavcu, rdeča = kar gre v javne blagajne. Rdeča nosi poanto, črna je ozadje zanjo.
- Med deloma vrstice je 3 px presledek. Vrednosti so izpisane pod vrstico v črnem besedilu, ne v barvi dela.
- Naslov grafa pove, kaj graf kaže, ne sklepa. Sklep (razlika) je izpisan pod grafom.
- Pod grafom je zložljiv razdelek »Podatki in predpostavke« s preglednico in opisom modela.
- Ocene so označene z »≈«, scenariji z besedo »scenarij«. Vir je naveden pod številkami.

### Besedilo na strani

- Naslovi kratki, v velikih črkah, brez pike. Klicaj samo v sloganih.
- Vsak argument: naslov do štirih besed + največ tri kratke povedi.
- Nagovor v drugi osebi ednine (»oddaj«, »natisni«, »prinesi«).
- Številke z ločilom tisočic (2.500), datumi kratko (17. 12.).

### Odzivnost

- Telefon je izhodišče: ena kolona, plakatne vrstice čez celo širino, preglednica se zloži v kartice.
- Od 700 px argumenti v dveh, od 1040 px v treh stolpcih.
- Od 900 px naslovnica v dveh stolpcih, od 1100 px zemljevid ob preglednici.

## 4. Česa ne delati

- Ne dodajati fotografij, prelivov na besedilu, zaobljenih vogalov ali mehkih senc.
- Ne uvajati dodatnih barv.
- Ne uporabljati malih črk v naslovih in ne sredinske poravnave.
- Ne dajati sence plakatnim črkam na črni ploskvi.
- Na grafiki: ne več kot dve vrstici na ploskev in ne več kot štiri besede skupaj.
