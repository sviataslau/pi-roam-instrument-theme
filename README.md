# Instrument theme

Makes Pi Roam look like Herdr's Instrument layout: warm paper surfaces, an orange accent, IBM Plex type and pill tabs.

It is one stylesheet, `instrument.css`, loaded on every page:

- **Colours**: Herdr's `instrument-light` and `instrument-dark` themes mapped onto Pi Roam's design tokens. Light, Dark
  and System in your settings keep working; each gets its Instrument palette.
- **Type**: IBM Plex Sans for the interface, IBM Plex Mono for section titles, JetBrains Mono for code and for what an
  agent writes. The fonts are in `fonts/` (SIL Open Font License, see the two licence files there).
- **Shapes**: tabs are pills on the darker chrome (the one in use is orange), a pane is a sheet with rounded top
  corners, the rail's row in use is white.

Turn it off on the Plugins page to get Pi Roam's own look back.

## Change it

Edit `instrument.css`, then Apply on the Plugins page. The palette is the `--instrument-*` variables at the top. The
shape rules match Pi Roam's own class names by their ends (`[class*="_tab_bar_band"]`); after an update of Pi Roam one
that no longer matches only falls back to the built-in look.

## Credit

The look comes from [Instrument](https://github.com/jordan-sussman/herdr-instrument), a Teenage Engineering inspired
layout for Herdr by Jordan Sussman, published under the Apache-2.0 licence. This plugin maps its palette and shapes
onto Pi Roam; it shares no code with it.
