// Instrument's two sounds (sounds/, from the Instrument layout for Herdr) and their switch in the person's settings.
// The indicator plays one when work finishes and the other when a session fails (`indicator.tsx`).
import { ErrorLine, SwitchRow, useAction } from "@earendil-works/pi-roam/v1/web";
import { type PreferenceControlProps, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { Sounds } from "./preferences.ts";
import blocked from "./sounds/instrument-blocked.mp3?url";
import done from "./sounds/instrument-done.mp3?url";

/** Each sound's player, made at its first use and kept. */
const players = new Map<string, HTMLAudioElement>();

/**
 * Plays the sound for `why`. A browser refuses sound on a page nobody has pressed anything in yet; that refusal is
 * swallowed: the indicator's glow still shows.
 */
export function playSound(why: "done" | "failed"): void {
	const url = why === "done" ? done : blocked;
	let player = players.get(url);
	if (player === undefined) {
		player = new Audio(url);
		players.set(url, player);
	}
	player.currentTime = 0;
	void player.play().catch(() => undefined);
}

/** The sounds' switch in the person's settings. */
export function SoundsRow({ label, description }: PreferenceControlProps) {
	const [sounds, set] = usePreference(Sounds);
	const action = useAction();
	return (
		<>
			<SwitchRow
				checked={sounds}
				data={{ "data-preference-sounds": sounds ? "on" : "off" }}
				description={description}
				disabled={action.pending}
				label={label}
				onChange={(on) => {
					void action.run((ctx) => set(on, ctx));
					// A sample of what was turned on, and the press that lets this page sound from now on.
					if (on) playSound("done");
				}}
			/>
			<ErrorLine text={action.error} />
		</>
	);
}
