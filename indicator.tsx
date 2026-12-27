// Herdr's indicator atop the rail: an orange dial and a grille of holes. The dial's dot orbits while any session's
// agent works, beats while one failed, is blue while an answer is unread, else rests; the grille glows three times
// when work finishes (green) or fails (red), with Instrument's sound for each unless the person turned sounds off.
//
// What it reads is the rail's own status marks (`data-session-mark`, the sessions plugin's hook on every mark), looked
// up twice a second: the sessions the rail lists are the ones counted, so a session under a closed fold is not.
import { usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useEffect, useRef, useState } from "react";
import styles from "./indicator.module.css";
import { Sounds } from "./preferences.ts";
import { playSound } from "./sounds.tsx";

/** The dial's state, in Herdr's priority. */
type Dial = "failed" | "working" | "unread" | "idle";

/** A glow under way: its colour's reason and a count, so a second one restarts the animation. */
type Glow = { readonly why: "done" | "failed"; readonly run: number };

/** How often the marks are read. */
const READ_MS = 500;

/** The marks' state now. */
function readDial(): Dial {
	const marks = new Set<string>();
	for (const mark of document.querySelectorAll("[data-session-mark]"))
		marks.add(mark.getAttribute("data-session-mark") ?? "");
	if (marks.has("failed")) return "failed";
	if (marks.has("working")) return "working";
	if (marks.has("unread")) return "unread";
	return "idle";
}

/** The indicator (see the file's head). */
export function Indicator() {
	const [dial, setDial] = useState<Dial>("idle");
	const [glow, setGlow] = useState<Glow | undefined>(undefined);
	const [sounds] = usePreference(Sounds);
	// Read by the timer below, which starts once.
	const sounding = useRef(sounds);
	sounding.current = sounds;
	useEffect(() => {
		let before: Dial | undefined;
		let run = 0;
		const read = () => {
			const now = readDial();
			if (now === before) return;
			if (before !== undefined) {
				const why = now === "failed" ? "failed" : before === "working" ? "done" : undefined;
				if (why !== undefined) {
					setGlow({ why, run: ++run });
					if (sounding.current) playSound(why);
				}
			}
			before = now;
			setDial(now);
		};
		read();
		const timer = setInterval(read, READ_MS);
		return () => clearInterval(timer);
	}, []);
	return (
		<div aria-hidden className={styles.indicator} data-instrument-indicator={dial}>
			<span className={styles.dial}>
				<span className={styles.dot} />
			</span>
			<span className={styles.grille}>
				{glow === undefined ? null : (
					<span
						className={styles.glow}
						data-glow={glow.why}
						key={glow.run}
						onAnimationEnd={() => setGlow((current) => (current === glow ? undefined : current))}
					/>
				)}
			</span>
		</div>
	);
}
