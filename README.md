# Earth Haters — browser edition

Play: https://finleypuptaylor-afk.github.io/earth-haters/

Version 0.10.0. This repository contains the public website and exported
browser game, not the private editable Godot project. No install is needed.

## Publishing updates

Keep this repository and the main branch/root GitHub Pages configuration.
Build the next version from the private project using release_tools/build_release.py,
then run release_tools/package_pages.py --version VERSION --site-dir THIS_CHECKOUT.
Commit and push the generated site to main. GitHub Pages deploys the update at the
same URL. Do not replace this repository or rename the game/save namespace.

The browser export is single-threaded and does not need custom COOP/COEP headers.
All game asset URLs are relative, including when hosted under /earth-haters/play/.

## Saves and requirements

Desktop keyboard/mouse and WebGL 2 are required. Saves stay in browser storage
on the player's device and site origin. itch.io and GitHub Pages have separate
storage; moving to this site does not import an itch.io save. Site updates preserve
the same origin and the existing game save namespace.

## Credits

See play/CREDITS.txt, play/ACKNOWLEDGMENTS.txt and the bundled software license files.
Website screenshots are original Earth Haters project captures. Third-party game
assets retain their own licenses; no blanket repository license overrides them.
