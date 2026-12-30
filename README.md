# Instrument theme

Makes Pi Roam look like Herdr's Instrument layout: warm paper surfaces, an orange accent, IBM Plex type and pill tabs.

![Pi Roam in the Instrument theme: the rail with the indicator, projects with their keycaps and a session's pull request, and a conversation in JetBrains Mono on warm paper](docs/screenshot.png)

It is one stylesheet, `instrument.css`, loaded on every page:

- **Colours**: Herdr's `instrument-light` and `instrument-dark` themes mapped onto Pi Roam's design tokens. Light, Dark
  and System in your settings keep working; each gets its Instrument palette.
- **Type**: IBM Plex Sans for the interface, IBM Plex Mono for section titles, JetBrains Mono for code and for what an
  agent writes. The fonts are in `fonts/` (SIL Open Font License, see the two licence files there).
- **Shapes**: tabs are pills on the darker chrome (the one in use is orange), a pane is a sheet with rounded top
  corners, the rail's row in use is white.

- **Sounds**: Instrument's own two, one when an agent finishes its work and one when a session fails, played by the
  indicator atop the rail. A switch in your settings (Preferences, Instrument theme) turns them off.
- **Project keys**: with the [project hotkeys](https://github.com/sviataslau/pi-roam-project-hotkeys) plugin, the key
  that opens a project shows on its row as a keycap. Without that plugin, or with no key assigned, nothing shows.
- **Your avatar**: a picture beside your own messages. Choose one in your settings (your name in the title bar,
  Preferences, Instrument theme). It is cut to a 128 px square and kept as your preference, so it follows you to
  every device; only you see it. The theme ships none.

Turn it off on the Plugins page to get Pi Roam's own look back.

## Change it

Edit `instrument.css`, then Apply on the Plugins page. The palette is the `--instrument-*` variables at the top. The
shape rules match Pi Roam's own class names by their ends (`[class*="_tab_bar_band"]`); after an update of Pi Roam one
that no longer matches only falls back to the built-in look.

## Credit and licence

The look comes from [Instrument](https://github.com/jordan-sussman/herdr-instrument), a Teenage Engineering inspired
layout for Herdr by Jordan Sussman, published under the Apache-2.0 licence. This plugin is derived from it: its
colours are Instrument's themes mapped onto Pi Roam's design tokens, and its shapes follow Instrument's layout.

The plugin is under the Apache-2.0 licence too (`LICENSE`); `NOTICE` carries Instrument's notice and says what was
changed. The fonts keep their own licence, the SIL Open Font License, in `fonts/`.
