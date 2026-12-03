👻 Snapchat – Simulacija znaka z bezierCurveTo() in <svg>

Šolska naloga, ki simulira znak podjetja Snap Inc. (Snapchat) v okolju HTML5 s pomočjo dveh tehnik vektorskega risanja: JavaScript metode ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y) na elementu <canvas> ter neposrednega vektorskega izrisa z značko <svg>.

Spletna stran je oblikovana po vzoru uradne vstopne strani snapchat.com z značilno rumeno barvno shemo (#FFFC00), navigacijsko vrstico, prijavno kartico in primerjalnim prikazom vseh zahtev naloge.

📋 Zahteve naloge in izvedba

Izris znaka s funkcijo bezierCurveTo() (script.js)

Znak je izrisan na HTML5 <canvas> z uporabo ročno določenih kubičnih Bézierjevih krivulj (ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)).

Vključen je interaktivni gumb »Prikaži kontrolne točke«, ki na platnu izriše vozlišča in kontrolne ročice posameznih krivulj.

Izris znaka z značko <svg> (index.html, final_pot.svg)

Znak je bil obkrožen v programu GIMP z orodjem Poti (Paths), izvožen v format .svg (final_pot.svg, 403 točke) in vključen neposredno v HTML5 dokument znotraj značke <svg>.

Isti vektorski znak je uporabljen tudi v navigacijski vrstici in kot ikona zavihka (favicon.svg).

Priložena originalna slika (Snapchat-Logo.jpg)

Izvirna slika znaka je priložena v mapi projekta in prikazana ob obeh vektorskih izrisih za neposredno primerjavo.

📁 Struktura projekta

snap_naloga_komplet/
├── index.html          # Glavni HTML5 dokument (struktura strani in <svg> znak)
├── style.css           # Oblikovanje v slogu spletne strani Snapchat
├── script.js           # Izris znaka na <canvas> z bezierCurveTo() in prikaz kontrolnih točk
├── favicon.svg         # Vektorska ikona zavihka brskalnika
├── final_pot.svg       # Izvorna pot, izvožena iz programa GIMP
├── Snapchat-Logo.jpg   # Originalna referenčna slika znaka
└── README.md           # Dokumentacija projekta


🚀 Zagon projekta

Lokalno na računalniku

Prenesi ali kloniraj repozitorij.

Odpri mapo projekta in dvoklikni datoteko index.html, da se odpre v spletnem brskalniku.

Objava na GitHub Pages

Vse datoteke naloži v svoj GitHub repozitorij.

Odpri Settings → Pages.

Pod Branch izberi main (mapa /root) in klikni Save.

Čez nekaj trenutkov bo stran dostopna na tvojem javnem naslovu GitHub Pages.

🛠️ Uporabljene tehnologije in orodja

HTML5 (<canvas>, <svg>, semantične značke)

CSS3 (CSS Grid, Flexbox, odzivno oblikovanje)

JavaScript (Canvas 2D API – moveTo, bezierCurveTo)

GIMP (orodje Poti za izdelavo in izvoz Bézierjevih krivulj)
