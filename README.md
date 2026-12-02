# FreqHeal

A web app for frequency healing, for yourself and for others: binaural beats, isochronic tones, solfeggio and chakra frequencies, sound layers (rain, ocean, wind, campfire, singing bowl, noise), calm music, sound journeys with crystal singing bowls, guided relaxation with a soft voice, a breathing guide, a session journal and a Studio where you play your own frequencies live.

Everything runs in the browser. There is no server and no account. Your data (programs, people, journal) stays on the device you use the app on.

## Getting started

- **Online:** open this repository's GitHub Pages link.
- **iPhone:** open the link in Safari and choose **Share → Add to Home Screen**. FreqHeal then opens as a full-screen app and also works offline.
- **Locally:** double-click `index.html`. Playing on with a locked screen and offline use won't work this way, because they need a service worker.

## Discover

On **Discover**, the categories are arranged in four groups, each in its own row: *Rest & Sleep*, *Mind & Balance*, *Energy & Focus* and *Sound & Music*. Your own programs are under *Your own*. Next to the title you choose whether you see the programs as large cards (**Cards**) or as a compact list (**List**). The app remembers your choice.

## Music

There are 35 calm pieces of music: piano, harp, strings, space ambient and classical piano (Satie, Debussy, Chopin). You can use them in two ways.

- **Under a frequency:** in the player, pick a piece under **🎵 Music**. The program's frequency then plays softly beneath the music. The music is played slightly higher or lower so that the frequency lands exactly on a pure note of the piece; the frequency itself does not change.
- **On its own, without a frequency:** the **🎵 Music** category has every piece as its own card. The sound layers (rain, ocean, singing bowl and so on), the timer and the breathing guide all still work, and the music keeps playing when your screen is locked. Use the music button in the player to switch pieces without stopping.

You set the balance between music, frequency and sound layers under **Sound layers**. The music is not included in the WAV export and is not stored offline.

The music is by Kevin MacLeod (incompetech.com), Stellardrone, Chris Zabriskie and Scott Buckley, under Creative Commons licenses. The classical recordings are public domain or CC0. See [music/CREDITS.md](music/CREDITS.md) for the full credit for each piece.

## Sound Journey

The **🔮 Sound Journey** category has eight journeys with crystal (quartz) singing bowls, from 7 to 30 minutes: *Chakra Crystal Journey*, *Grand Crystal Sound Journey*, *Deep Earth*, *Heart Opening*, *Moonlight Sleep Journey*, *Celestial Crystal Rain*, *Harmony at 432 Hz* and *Crystal Reset*.

You hear different kinds of bowls (frosted, clear, alchemy and small high bowls). They are sung by rubbing a wand around the rim or struck softly, and they are placed in the space around you, so use headphones. The sound journeys were synthesized for FreqHeal and are free to use. You can also choose them as music under a frequency.

## Guided Relaxation

The **🎧 Guided Relaxation** category has three programs with a soft English female voice: *Whispered Sleep*, *Body Scan* and *Breathe With Me*. The voice fills every step of the program. A binaural beat plays softly beneath it.

Under **Sound layers** you choose how you hear the voice:

- **🎧 Ear to ear:** the voice moves from ear to ear. Use headphones.
- **🔈 Stereo:** the voice sounds in the center, which also works well on a speaker.

You can switch during a session; the voice simply keeps going. You also set the voice volume under **Sound layers**. No frequency is known to trigger ASMR tingles, so the beat is meant for relaxation, not for the tingles. The voice was made with the open-source voice model Kokoro, see [music/CREDITS.md](music/CREDITS.md).

## Playing on with a locked screen

On a phone, a session plays as a regular audio file (WAV). `sw.js` generates that file piece by piece while it plays. As a result:

- the sound keeps playing when the screen is locked or when you open another app
- play, pause and next step appear on your lock screen
- the iPhone's silent switch does not mute the sound

You can change this under ⚙ → *Keep playing when the screen is locked*. The Studio always plays live through Web Audio, so it does stop when you lock the screen.

## Sharing a session

In the player, tap **🔗 Share**, or tap **Share** on a program. Fill in who the session is for, your name, the intention and an optional personal message, then send the link via WhatsApp, Messages or email. You can also include your sound layers, the breathing guide and the duration.

The whole session is stored in the link, after the `#` sign. That part of a link is never sent to a server, so nothing is stored or uploaded. The recipient sees a welcome card, starts the session with one tap and can save it to their own programs.

## Files

| File | What |
|---|---|
| `index.html` | The whole app: interface, audio engine and storage |
| `music/` | Music, sound journeys, guided voices and license credits |
| `sw.js` | Service worker for offline use and background playback |
| `manifest.webmanifest`, `icons/` | Settings and icons for installing as an app |

## Backup

Go to ⚙ → **⬇ Export** for a JSON backup of all your data. Use **⬆ Import** to restore it, for example on another device.

---

FreqHeal is meant for relaxation and well-being. It does not replace medical advice or treatment.
