// The theme's page side: one stylesheet over Pi Roam's own (`instrument.css`) and Herdr's indicator atop the coding
// rail (`indicator.tsx`). The server serves both with this script and swaps them at a reload; turning the plugin off
// on the Plugins page takes the look away again.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { CodingRailSections } from "@earendil-works/pi-roam/v1/web/coding";
import "./instrument.css";
import { Indicator } from "./indicator.tsx";
import { instrumentPlugin } from "./plugin.ts";

export default defineFacet((_host, self) => {
	self.contribute(CodingRailSections, [
		{ slot: "header", part: instrumentPlugin.id("indicator"), order: 0, component: Indicator },
	]);
});
