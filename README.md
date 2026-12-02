# FreqHeal

Een web-app voor frequency healing, voor jezelf en voor anderen: binaurale beats, isochrone tonen, solfeggio- en chakrafrequenties, geluidslagen (regen, oceaan, wind, kampvuur, klankschaal, ruis), rustige muziek, klankreizen met kristallen klankschalen, geleide ontspanning met een zachte stem, een ademgids, een sessielogboek en een Studio waarin je live je eigen frequenties draait.

Alles draait in de browser. Er is geen server en geen account nodig. Je gegevens (programma's, mensen, logboek) blijven op het apparaat waarop je de app gebruikt.

## Gebruiken

- **Online:** open de GitHub Pages-link van deze repository.
- **iPhone:** open de link in Safari en kies **Deel → Zet op beginscherm**. FreqHeal opent dan als app op volledig scherm en werkt ook offline.
- **Lokaal:** dubbelklik op `index.html`. Doorspelen bij een vergrendeld scherm en offline gebruik werken dan niet, omdat daar een service worker voor nodig is.

## Ontdekken

Op **Discover** staan de categorieën in vier groepen, elk in een eigen rij: *Rest & Sleep*, *Mind & Balance*, *Energy & Focus* en *Sound & Music*. Je eigen programma's staan onder *Your own*. Rechts naast de titel kies je of je de programma's als grote kaarten (**Cards**) of als compacte lijst (**List**) ziet. De app onthoudt die keuze.

## Muziek

Er zijn 35 rustige muziekstukken: piano, harp, strijkers, space ambient en klassieke piano (Satie, Debussy, Chopin). Je kunt ze op twee manieren gebruiken.

- **Onder een frequentie:** kies in de speler bij **🎵 Music** een stuk. De frequentie van het programma klinkt dan zacht onder de muziek. De muziek wordt iets hoger of lager afgespeeld, zodat de frequentie precies op een zuivere toon van het stuk valt; de frequentie zelf verandert niet.
- **Los, zonder frequentie:** de categorie **🎵 Music** heeft elk stuk als eigen kaart. Ook dan werken de geluidslagen (regen, oceaan, klankschaal enzovoort), de timer en de ademgids, en speelt de muziek door met een vergrendeld scherm. Via de muziekknop in de speler wissel je van stuk zonder te stoppen.

De verhouding tussen muziek, frequentie en geluidslagen regel je bij **Sound layers**. De muziek zit niet in de WAV-export en wordt niet offline bewaard.

De muziek is van Kevin MacLeod (incompetech.com), Stellardrone, Chris Zabriskie en Scott Buckley, onder Creative Commons-licenties. De klassieke opnamen zijn publiek domein of CC0. Zie [music/CREDITS.md](music/CREDITS.md) voor de volledige vermelding per stuk.

## Sound Journey

De categorie **🔮 Sound Journey** heeft acht klankreizen met kristallen (kwarts) klankschalen, van 7 tot 30 minuten: *Chakra Crystal Journey*, *Grand Crystal Sound Journey*, *Deep Earth*, *Heart Opening*, *Moonlight Sleep Journey*, *Celestial Crystal Rain*, *Harmony at 432 Hz* en *Crystal Reset*.

Er klinken verschillende soorten schalen (frosted, clear, alchemy en kleine hoge schalen). Ze worden met een stok langs de rand gewreven of zacht aangeslagen, en staan in de ruimte om je heen. Gebruik daarom een koptelefoon. De klankreizen zijn voor FreqHeal gesynthetiseerd en vrij te gebruiken. Je kunt ze ook als muziek onder een frequentie kiezen.

## Guided Relaxation

De categorie **🎧 Guided Relaxation** heeft drie programma's met een zachte Engelse vrouwenstem: *Whispered Sleep*, *Body Scan* en *Breathe With Me*. De stem vult alle stappen van het programma. Een binaurale beat klinkt zacht onder de stem.

Bij **Sound layers** kies je hoe je de stem hoort:

- **🎧 Ear to ear:** de stem beweegt van oor tot oor. Gebruik een koptelefoon.
- **🔈 Stereo:** de stem klinkt in het midden, ook prettig via een speaker.

Je kunt tijdens een sessie wisselen; de stem loopt gewoon door. Het volume van de stem regel je ook bij **Sound layers**. Er bestaat geen frequentie die ASMR-tintelingen opwekt, dus de beat is bedoeld voor ontspanning, niet voor de tintelingen. De stem is gemaakt met het open-source stemmodel Kokoro, zie [music/CREDITS.md](music/CREDITS.md).

## Doorspelen bij een vergrendeld scherm

Op een telefoon wordt een sessie afgespeeld als gewoon audiobestand (WAV). `sw.js` berekent dat bestand stukje voor stukje terwijl het speelt. Daardoor:

- speelt het geluid door als het scherm vergrendeld is of als je een andere app opent
- staan afspelen, pauzeren en volgende stap op je vergrendelscherm
- dempt de stilschakelaar van de iPhone het geluid niet

Dit kun je instellen via ⚙ → *Keep playing when the screen is locked*. De Studio speelt altijd live via Web Audio, dus die stopt wel als je het scherm vergrendelt.

## Een sessie delen

Tik in de speler op **🔗 Share** of bij een programma op **Share**. Vul in voor wie de sessie is, je naam, de intentie en eventueel een persoonlijk bericht, en stuur de link via WhatsApp, Berichten of mail. Je kunt ook je geluidslagen, de ademgids en de duur meesturen.

De hele sessie zit in de link, achter het `#`-teken. Dat deel van de link wordt niet naar een server gestuurd, dus er wordt niets opgeslagen of geüpload. De ontvanger ziet een welkomstkaart, start de sessie met één tik en kan hem bewaren bij de eigen programma's.

## Bestanden

| Bestand | Wat |
|---|---|
| `index.html` | De hele app: interface, audio-engine en opslag |
| `music/` | Muziekstukken, klankreizen, gesproken begeleiding en licentievermelding |
| `sw.js` | Service worker voor offline gebruik en het afspelen op de achtergrond |
| `manifest.webmanifest`, `icons/` | Instellingen en iconen voor installatie als app |

## Back-up

Ga naar ⚙ → **⬇ Export** voor een JSON-back-up van al je gegevens. Met **⬆ Import** zet je die terug, bijvoorbeeld op een ander apparaat.

---

FreqHeal is bedoeld voor ontspanning en welzijn. Het vervangt geen medisch advies of medische behandeling.
