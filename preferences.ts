// The theme's personal preferences.

import { str } from "@earendil-works/pi-roam/v1";
import { instrumentPlugin } from "./plugin.ts";

/** The most an avatar's data URL takes: a 128 px JPEG is a tenth of it. */
export const AVATAR_MAX = 200_000;

/**
 * The person's avatar beside their own messages: a small picture as a `data:image/…` URL (the page's policy loads
 * pictures from Pi and from data URLs only), or "" for none. The page makes it from a file the person chooses
 * (`avatar.tsx`).
 */
export const Avatar = instrumentPlugin.preference<string>("avatar", {
	version: 1,
	schema: str({ maxLength: AVATAR_MAX }),
	default: "",
});
