// The theme's page side: one stylesheet over Pi Roam's own (`instrument.css`), Herdr's indicator atop the coding rail
// (`indicator.tsx`) with its sounds (`sounds.tsx`) and the person's avatar by their own messages (`avatar.tsx`). The server serves them with this
// script and swaps them at a reload; turning the plugin off on the Plugins page takes the look away again.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { pageHold } from "@earendil-works/pi-roam/v1/web";
import { CodingRailSections } from "@earendil-works/pi-roam/v1/web/coding";
import { preferenceView } from "@earendil-works/pi-roam/v1/web/preferences";
import "./instrument.css";
import { AvatarHold, AvatarRow } from "./avatar.tsx";
import { Indicator } from "./indicator.tsx";
import { SoundsRow } from "./sounds.tsx";
import { messages } from "./messages.ts";
import { instrumentPlugin } from "./plugin.ts";
import { Avatar, Sounds } from "./preferences.ts";

export default defineFacet((_host, self) => {
	self.contribute(CodingRailSections, [
		{ slot: "header", part: instrumentPlugin.id("indicator"), order: 0, component: Indicator },
	]);
	pageHold(self, AvatarHold);
	preferenceView(self, {
		preference: Avatar,
		title: messages.message("avatar"),
		group: messages.message("group"),
		description: messages.message("avatarLine"),
		component: AvatarRow,
	});
	preferenceView(self, {
		preference: Sounds,
		title: messages.message("sounds"),
		group: messages.message("group"),
		description: messages.message("soundsLine"),
		component: SoundsRow,
	});
	self.contribute(Translations, messages.translations);
});
