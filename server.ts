// The theme's server side: it declares the theme's preferences, so each person's value is kept for them.

import { defineFacet } from "@earendil-works/pi-roam/v1";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { Avatar, Sounds } from "./preferences.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [Avatar, Sounds]);
});
