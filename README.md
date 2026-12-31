<p align="center"><a href="https://etereai.com/modules/community/"><img src="https://raw.githubusercontent.com/etere-ai/modules/main/docs/banner.png" alt="Modules for your radio: one file, no programming"></a></p>

<h1 align="center">Community modules for Etere.AI</h1>

<p align="center">
  <a href="https://github.com/etere-ai/modules/actions/workflows/check.yml"><img src="https://github.com/etere-ai/modules/actions/workflows/check.yml/badge.svg" alt="check"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-e58a2e" alt="MIT licence"></a>
  <a href="https://etereai.com/modules/community/"><img src="https://img.shields.io/badge/status-beta-3f7d4e" alt="beta"></a>
</p>

<p align="center">
  <a href="#the-modules">The modules</a> · <a href="#make-one">Make one</a> · <a href="#send-it-in-three-steps">Send it</a> · <a href="#looking-for-contributors">Looking for contributors</a> · <a href="#what-you-earn">What you earn</a> · <a href="#what-a-module-can-and-cannot-do">Limits</a>
</p>

[Etere.AI](https://etereai.com) is a shortwave radio for the Mac. A module is a unit you mount on it, with its own glass,
keys and lamps. **You make one by writing a single file: no programming.** You say what to show and where to tune, and the
app draws it with the same metal as ours.

## The modules

### [DX BEACONS](modules/ncdxf-beacons.json)

Eighteen beacons around the world take turns every ten seconds. The one on the air now is lit.

<a href="https://etereai.com/modules/community/ncdxf-beacons/"><img src="docs/ncdxf-beacons.webp" alt="DX BEACONS, as the app draws it"></a>

### [TIME SIGNALS](modules/time-signals.json)

The stations that beat the seconds for the whole world. Hearing one tells you at once if a band is open.

<a href="https://etereai.com/modules/community/time-signals/"><img src="docs/time-signals.webp" alt="TIME SIGNALS, as the app draws it"></a>

### [DIGITAL MODES](modules/digital-calling.json)

Where FT8, FT4 and WSPR gather on every shortwave band. Tune, then switch on the decoder.

<a href="https://etereai.com/modules/community/digital-calling/"><img src="docs/digital-calling.webp" alt="DIGITAL MODES, as the app draws it"></a>

### [DISTRESS WATCH](modules/distress-watch.json)

Distress channels of ships and emergency centres of radio amateurs. To listen only, never to call for help.

<a href="https://etereai.com/modules/community/distress-watch/"><img src="docs/distress-watch.webp" alt="DISTRESS WATCH, as the app draws it"></a>

They are added from Etere.AI 3.3 for the Mac, which is **not out yet**: **Modules > Community modules…**, in the menu bar.
This is a beta, until 26 January 2027.

## Make one

Copy [`template.json`](template.json) and change it: it explains itself line by line. Choose the instrument on the front
with `look`:

| `look` | What you get |
|---|---|
| `map` | 🗺️ The world with day and night, and who is transmitting now |
| `clock` | 🕐 A station clock in UTC beside the table |
| `bands` | 🎛️ A key with its lamp for each band, and the time left of the transmission going on |
| `dial` | 📻 The tuning scale of an old receiver, with its needle |
| `list` | 📋 A table of stations |

With Etere.AI 3.3 open **Modules > Community modules… > Open a file**: the module goes on the radio and follows the file every time
you save it. Without it you can check the file with Node.js 18 or later:

```
node check.mjs my-module.json
```

## Send it in three steps

1. **Check it.** `check.mjs`, or the page below, tells you what is wrong and where.
2. **Send it**, one way or the other:
   - 🌐 paste it at **[etereai.com/modules/community/submit](https://etereai.com/modules/community/submit/)**;
   - 🔀 or open a **pull request** that adds `modules/<id>.json`. The file has the name of the module's `id`, and the check runs by itself.
3. **We answer.** We look at whether the frequencies are right (tell us where they come from), whether the words are clear,
   and whether it does something the others do not. Then it is published with your name on it.

Either way you accept the [conditions](https://etereai.com/modules/community/submit/#terms).

## Looking for contributors

Do you know a band, a net, a service, the stations in your language? That is what we need, more than code.

- 🙋 Pick one of the [modules we would like to have](https://github.com/etere-ai/modules/issues?q=is%3Aissue+is%3Aopen+label%3A%22module+wanted%22).
- 💬 Ask or propose something in the [Discussions](https://github.com/etere-ai/modules/discussions).
- ✏️ Found a wrong frequency? Open an [issue](https://github.com/etere-ai/modules/issues/new), with where the right one comes from.

## What you earn

Publishing a free module costs nothing. To sell one there is Etere.AI Dev: 99 € a year, and of what remains after taxes and the store's
commission 70% goes to the author and 30% to us. In the beta sales are not open and nobody pays: the [details and an example](https://etereai.com/modules/community/submit/#money).

## What a module can and cannot do

- ✅ List frequencies, say when they are on the air, light the one whose turn it is, tune the radio.
- ⛔ Transmit, run code, read anything about the listener, connect to the internet.

## Licence

The template, the checker and the modules by Etere.AI are under the [MIT licence](LICENSE). A module by another author
stays its author's, who lets us publish it here and in Etere.AI.
