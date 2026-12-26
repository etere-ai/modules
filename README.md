<p align="center"><a href="https://etereai.com/marketplace/"><img src="https://raw.githubusercontent.com/etere-ai/modules/main/docs/banner.png" alt="Modules for your radio: one file, no programming"></a></p>

# Modules for Etere.AI

Free add-ons for [Etere.AI](https://etereai.com), the shortwave radio for the Mac. Each one is a single file that says
what to show on the front of the module and where each row tunes the radio. These are the modules of the
[marketplace](https://etereai.com/marketplace/), in beta until 26 January 2027.

| Module | What it does |
|---|---|
| [TIME SIGNALS](modules/time-signals.json) | The stations that beat the seconds for the whole world. Hearing one tells you at once if a band is open. |
| [DX BEACONS](modules/ncdxf-beacons.json) | Eighteen beacons around the world take turns every ten seconds. The one on the air now is lit. |
| [DIGITAL MODES](modules/digital-calling.json) | Where FT8, FT4 and WSPR gather on every shortwave band. Tune, then switch on the decoder. |
| [DISTRESS WATCH](modules/distress-watch.json) | Distress channels of ships and emergency centres of radio amateurs. To listen only, never to call for help. |

They are added from Etere.AI 3.3 for the Mac, which is not out yet: **Modules > Marketplace…**, in the menu bar.

## Make one

1. Copy [`template.json`](template.json) and change it. There is no code to write: the file explains itself line by line.
2. In Etere.AI open **Modules > Marketplace… > Open a file**. The module goes on the radio, and follows the file every
   time you save it. If something is wrong the window says what and where.
3. Without that version you can still check the file, with Node.js 18 or later:

```
node check.mjs my-module.json
```

## Send it

Two ways, the same result:

- paste it at [etereai.com/marketplace/submit](https://etereai.com/marketplace/submit/);
- or open a pull request that adds `modules/<id>.json`. The file name is the `id` of the module, and the check runs by itself.

Either way you accept the [terms](https://etereai.com/marketplace/submit/#terms). Tell us where the frequencies come from.
We look at whether they are right, whether the words are clear, and whether it does something the others do not.

## What a module can and cannot do

- It can list frequencies, say when they are on the air, light the one whose turn it is, and tune the radio.
- It cannot transmit, run code, read anything about the listener or connect to the internet.

## Licence

The template, the checker and the modules by Etere.AI are under the [MIT licence](LICENSE). A module by another author
stays its author's, who lets us publish it here and in Etere.AI.
