# Hatch²

A 2048 game where eggs merge into critters and, at 2048, a dragon. It installs as an app and works offline.

## Play

Swipe, drag, or use the arrow keys or WASD. Ctrl+Z (Cmd+Z on a Mac) undoes a move.

**Auto Play** appears before your first move and plays to 2048 by itself. Autoplay games never change your best score.

## Host it

There is no build step. Serve these files from any HTTPS host, such as GitHub Pages.
To try it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

If you change an icon, the font or the manifest, also change `VERSION` in `sw.js` so installed copies update.

## Credits

- QR codes: [qrcode.js](https://github.com/davidshimjs/qrcodejs), MIT License
- Font: [Inter](https://rsms.me/inter/), SIL Open Font License (see `inter-LICENSE.txt`)
