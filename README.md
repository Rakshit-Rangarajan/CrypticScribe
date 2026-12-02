<div align="center">
  <img src="public/crypticscribe.svg" width="80" alt="CrypticScribe emerald processor mark">
  <h1>CrypticScribe</h1>
  <p><em>Present technical training as interactive decks.</em></p>
  <p><a href="https://github.com/Rakshit-Rangarajan/CrypticScribe/releases/tag/v0.1.0-presenter.1"><strong>Get the presenter preview</strong></a> · <a href="#rehearse-a-deck">Rehearse a deck</a> · <a href="#run-from-source">Run from source</a></p>
</div>

## Rehearse a deck

Choose a built-in training deck and select **Present**. Use the arrow keys to move between slides and **Escape** to return to the library. The numbered slide controls also support keyboard focus.

![CrypticScribe rehearses a built-in slide, imports a retrospective, and opens its third slide](docs/media/presenter.gif)

[Deck library](docs/media/library.png) · [Presenter screenshot](docs/media/presenter.png)

## Import your own deck

Open [the sample retrospective JSON](public/presentations/sample-retrospective.json). Copy it and choose **Import Presentation → Import deck**. The app validates the deck before adding it to **Custom Uploads**. Imported decks stay in the current browser.

Decks can use title, problem, features, charts, prompt comparison, terminal transcript, and next-step slides. The built-in terminal slide plays a scripted example inside the presenter.

## Run from source

```sh
git clone https://github.com/Rakshit-Rangarajan/CrypticScribe.git
cd CrypticScribe
npm ci
npm run dev
```

Open the local address printed by Vite. The presenter and JSON importer require no account or AI API key. Use `npm run build` to build the static bundle, and `npm run lint` to check TypeScript.

<div align="center"><hr><p>CrypticScribe · Built by <a href="https://rakshitr.co.in">Rakshit Rangarajan</a></p></div>
