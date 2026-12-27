# Hatch²

A 2048 game where eggs merge into critters and, at 2048, a dragon. It installs as an app and works offline.

## Play

Swipe, drag, or use the arrow keys or WASD. Ctrl+Z (Cmd+Z on a Mac) undoes a move.

**Auto Play** is a demo that plays by itself. It starts from its button, or after 15 idle seconds on a new board. Touch the board to end it and get a fresh game. Its speed is in Settings, and it never changes your best score or saved game.

## Power-ups and gifts

- 🔨 **Smash** removes a tile, 🍪 **Snack** doubles a tile up to 256, and 🌀 **Shuffle** moves everything.
- You start each game with one of each and can hold three.
- Now and then a tile arrives with a 🎁. Merge it within 10 moves to win a power-up.
- A full board only ends the game when no power-up can help.
- Settings has a switch to turn power-ups and gifts off for a classic game.
- The Critter Book records every critter you have hatched.

## Host it

There is no build step. Serve these files from any HTTPS host, such as GitHub Pages.
To try it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Release an update

In `index.html`, raise the `build` number and describe the change in `news`. Open games check every few minutes and offer the update before the next new game. If the number doesn't change, players aren't told.

If you change an icon, the font or the manifest, also change `VERSION` in `sw.js` so installed copies update.

## Credits

- QR codes: [qrcode.js](https://github.com/davidshimjs/qrcodejs), MIT License
- Font: [Inter](https://rsms.me/inter/), SIL Open Font License (see `inter-LICENSE.txt`)
