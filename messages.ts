// The theme's texts people read: its preference's row in the person's settings.

import { instrumentPlugin } from "./plugin.ts";

export const messages = instrumentPlugin.messages({
	en: {
		group: "Instrument theme",
		avatar: "Your avatar",
		avatarLine: "A picture beside your own messages in a conversation. Only you see it.",
		choose: "Choose…",
		change: "Change…",
		remove: "Remove",
		sounds: "Sounds",
		soundsLine: "A sound when an agent finishes its work, and another when one fails.",
		notPicture: "That file is not a picture this browser can read.",
	},
	de: {
		group: "Instrument-Theme",
		avatar: "Dein Avatar",
		avatarLine: "Ein Bild neben deinen eigenen Nachrichten in einer Unterhaltung. Nur du siehst es.",
		choose: "Auswählen…",
		change: "Ändern…",
		remove: "Entfernen",
		sounds: "Töne",
		soundsLine: "Ein Ton, wenn ein Agent seine Arbeit beendet, und ein anderer, wenn einer scheitert.",
		notPicture: "Diese Datei ist kein Bild, das dieser Browser lesen kann.",
	},
});
