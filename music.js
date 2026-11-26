/* FreqHeal: generatieve muziek, gestemd op de frequentie van een stap.
 * Gedeeld door de pagina (WAV-export), de AudioWorklet (live afspelen) en de service worker (achtergrond).
 * Alles is een functie van de tijd t, zonder interne toestand: je kunt overal instappen en het klinkt hetzelfde.
 *
 * Een stap is { hz, mode, carrier } met mode 'tone' | 'binaural' | 'isochronic'.
 * - De grondtoon van de muziek volgt de draaggolf (binauraal/isochroon) of de toon zelf, in octaven verschoven.
 * - Binauraal: het klankbed is links en rechts precies hz uit elkaar gestemd, dus de beat zit in de muziek.
 * - Isochroon: het klankbed pulseert op hz.
 * - Onder de muziek klinkt zacht de oorspronkelijke frequentie.
 */
function FHMusicLib(){
  const TN = 4096, TAB = new Float32Array(TN + 1);
  for (let i = 0; i <= TN; i++) TAB[i] = Math.sin(i / TN * Math.PI * 2);
  const sn = x => { x -= Math.floor(x); const p = x * TN, i = p | 0; return TAB[i] + (TAB[i + 1] - TAB[i]) * (p - i); }; // x in perioden
  const h = n => { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };

  // Akkoorden in reine stemming, relatief aan de grondtoon R (96-192 Hz). b = bastoon.
  const CHORDS = [
    { b:1/2, n:[1, 5/4, 3/2, 9/4] },     // I add9
    { b:5/6, n:[1, 5/4, 5/3, 2] },       // vi
    { b:2/3, n:[4/3, 5/3, 2, 5/2] },     // IV maj7
    { b:3/4, n:[9/8, 3/2, 2, 9/4] },     // V sus
    { b:5/8, n:[5/4, 3/2, 15/8, 5/2] },  // iii
  ];
  const PROG = [0, 1, 2, 3, 0, 4, 2, 3];
  const PAD_AMP = [.13, .085, .075, .07, .05];
  const PENTA = [1, 9/8, 5/4, 3/2, 5/3, 2, 9/4, 5/2, 3, 10/3];
  const CONTOUR = [0, 1, 2, 1, 3, 2, 1, 0];

  const INST = {
    // zachte vilt-piano: lichte inharmoniciteit, hogere boventonen sterven sneller uit
    piano(f, a){
      const att = a < .006 ? a / .006 : 1; let v = 0;
      for (let n = 1; n <= 5; n++) v += sn(n * f * (1 + .0004 * n * n) * a) * Math.exp(-a * (.45 + .6 * n)) / (n * n * .7 + .3);
      return v * att;
    },
    // klankschaal: inharmonische boventonen, lange galm en een langzame zweving
    bowl(f, a){
      const att = a < .03 ? a / .03 : 1, w = 1 + .22 * sn(1.3 * a);
      return att * (sn(f * a) * Math.exp(-a * .2) * w
        + .5 * sn(2.71 * f * a) * Math.exp(-a * .38)
        + .26 * sn(5.15 * f * a) * Math.exp(-a * .7) * (2 - w)
        + .12 * sn(8.4 * f * a) * Math.exp(-a * 1.1));
    },
    // glasachtige glinstering boven het klankbed
    glass(f, a){
      const att = a < .08 ? a / .08 : 1;
      return att * Math.exp(-a * .32) * (sn(f * a) + .3 * sn(2.01 * f * a) * Math.exp(-a * .5) + .1 * sn(3.98 * f * a) * Math.exp(-a));
    },
  };
  const STYLES = {
    ambient: { P:16, D:3.4, dens:.45, L:9,  E:.53, inst:'glass', scale:PENTA, oct:4, mel:.07,  pad:1.15 },
    piano:   { P:12, D:1.5, dens:.68, L:6,  E:.41, inst:'piano', scale:PENTA, oct:2, mel:.2,   pad:.75 },
    bowls:   { P:18, D:4.4, dens:.8,  L:14, E:.67, inst:'bowl',  scale:[1, 3/2, 2, 5/2, 3, 4], oct:1, mel:.17, pad:.55 },
  };

  function create(style){
    const S = STYLES[style] || STYLES.ambient, inst = INST[S.inst], cache = new WeakMap();
    const TD = [0, S.E, 2 * S.E], TG = [1, .34, .13], TP = [1, -1, .6]; // echo's: vertraging, sterkte, panning

    function prm(s){
      let p = cache.get(s); if (p) return p;
      const tone = s.mode === 'tone', beat = tone ? 0 : +s.hz, c = tone ? +s.hz : +s.carrier;
      let R = c > 0 ? c : 128; while (R < 96) R *= 2; while (R >= 192) R /= 2;
      const band = tone ? 10 : beat, sp = band < 4 ? .7 : band < 8 ? .85 : band < 14 ? 1 : 1.25;
      p = { R, c, beat, tone, d: s.mode === 'binaural' ? beat / 2 : 0, iso: s.mode === 'isochronic',
        am: s.mode === 'isochronic' ? .6 : s.mode === 'binaural' && beat < 14 ? .1 : 0, P: S.P / sp, D: S.D / sp };
      cache.set(s, p); return p;
    }

    function voice(s, t, o){
      const p = prm(s); let L = 0, R = 0;
      // klankbed: langzame akkoordenreeks met zachte overgangen
      const u = t / p.P, k = Math.floor(u), fr = u - k, a = fr > .7 ? (fr - .7) / .3 : 0, wn = a * a * (3 - 2 * a);
      const bright = .2 + .12 * sn(t / 29);
      for (let c = 0; c < 2; c++){
        const w = c ? wn : 1 - wn; if (w <= 0) continue;
        const ch = CHORDS[PROG[(((k + c) % 8) + 8) % 8]];
        for (let i = 0; i < 5; i++){
          const f = p.R * (i ? ch.n[i - 1] : ch.b), g = w * PAD_AMP[i] * (.72 + .28 * sn(t * (.031 + .017 * i) + i * .21));
          const fl = f - p.d, fh = f + p.d;
          L += g * (sn(fl * t) + bright * sn(2 * fl * t) + .07 * sn(3 * fl * t));
          R += g * (sn(fh * t) + bright * sn(2 * fh * t) + .07 * sn(3 * fh * t));
        }
      }
      L *= S.pad; R *= S.pad;
      // de oorspronkelijke frequentie, zacht eronder
      if (p.tone){ if (p.c >= 20){ const v = .12 * sn(p.c * t); L += v; R += v; } }
      else if (p.iso){ const v = .14 * sn(p.c * t); L += v; R += v; }
      else { L += .13 * sn((p.c - p.d) * t); R += .13 * sn((p.c + p.d) * t); }
      if (p.am){ const m = 1 - p.am * (.5 - .5 * sn(p.beat * t + .25)); L *= m; R *= m; }
      // melodie: losse noten in korte frasen, met echo
      const j0 = Math.floor((t - S.L - 2 * S.E - .3 * p.D) / p.D), j1 = Math.floor(t / p.D);
      for (let j = j0; j <= j1; j++){
        if ((j & 7) === 7 || h(j * 4) > S.dens) continue;
        const on = j * p.D + h(j * 4 + 1) * .3 * p.D;
        const idx = Math.min(S.scale.length - 1, Math.floor(h((j >> 3) * 9 + 7) * 4) + CONTOUR[j & 7] + (h(j * 4 + 2) < .25 ? 1 : 0));
        const f = p.R * S.oct * S.scale[idx], pan = (h(j * 4 + 3) - .5) * 1.1, vel = S.mel * (.55 + .45 * h(j * 4 + 5));
        for (let ti = 0; ti < 3; ti++){
          const age = t - on - TD[ti]; if (age < 0 || age > S.L) continue;
          const v = inst(f, age) * vel * TG[ti] * Math.min(1, (S.L - age) * 2), q = (pan * TP[ti] + 1) * .125; // q in perioden: 0..0.25
          L += v * sn(q + .25); R += v * sn(q);
        }
      }
      o[0] = L * 1.5; o[1] = R * 1.5;
    }
    return { voice };
  }
  return { create, styles: Object.keys(STYLES) };
}
if (typeof self !== 'undefined') self.FHMusicLib = FHMusicLib;
