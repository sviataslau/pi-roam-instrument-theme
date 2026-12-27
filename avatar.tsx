// The person's avatar beside their own messages: its row in their settings (choose a picture, change it, remove it)
// and the page-wide hold that hands the picture to the stylesheet.
//
// A chosen file is drawn to a 128 px square (cut to its middle) and kept as a JPEG data URL in the person's preference
// (`Avatar`), so it follows them to every device and nothing is stored as a file. The hold writes it to the root as
// `--instrument-avatar` with `data-instrument-avatar`; `instrument.css` draws it by the reader's own messages
// (`[data-transcript-user="own"]`). The property is set through the CSSOM, which the page's style policy allows.
import { Button, Stack } from "@earendil-works/elanor-react";
import { ErrorLine, useAction, useMessages, ValueRow } from "@earendil-works/pi-roam/v1/web";
import { type PreferenceControlProps, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { type ChangeEvent, useLayoutEffect, useRef, useState } from "react";
import styles from "./avatar.module.css";
import { messages } from "./messages.ts";
import { AVATAR_MAX, Avatar } from "./preferences.ts";

/** The kept picture's side, in pixels: an avatar is drawn at 28 CSS px, so this serves a 4x screen. */
const SIDE = 128;

/** A value the stylesheet may take as a picture: a base64 image data URL and nothing else (no quote, no bracket). */
const PICTURE = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;

/** Whether `value` is a picture to draw. */
function isPicture(value: string): boolean {
	return value.length <= AVATAR_MAX && PICTURE.test(value);
}

/** `file` as a square JPEG data URL of `SIDE` pixels, cut to its middle; rejects when it is no picture. */
async function squared(file: File): Promise<string> {
	const bitmap = await createImageBitmap(file);
	try {
		const canvas = document.createElement("canvas");
		canvas.width = SIDE;
		canvas.height = SIDE;
		const drawing = canvas.getContext("2d");
		if (drawing === null) throw new Error("no canvas");
		const side = Math.min(bitmap.width, bitmap.height);
		// A see-through picture gets the paper's white under it: JPEG has no alpha.
		drawing.fillStyle = "#ffffff";
		drawing.fillRect(0, 0, SIDE, SIDE);
		drawing.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, SIDE, SIDE);
		return canvas.toDataURL("image/jpeg", 0.86);
	} finally {
		bitmap.close();
	}
}

/** Hands the person's avatar to the stylesheet for the page's life (see the file's head). */
export function AvatarHold() {
	const [avatar] = usePreference(Avatar);
	useLayoutEffect(() => {
		const root = document.documentElement;
		if (!isPicture(avatar)) return;
		root.style.setProperty("--instrument-avatar", `url("${avatar}")`);
		root.dataset.instrumentAvatar = "";
		return () => {
			root.style.removeProperty("--instrument-avatar");
			delete root.dataset.instrumentAvatar;
		};
	}, [avatar]);
	return null;
}

/** The avatar's row in the person's settings: the picture, Choose… or Change…, and Remove. */
export function AvatarRow({ label, description }: PreferenceControlProps) {
	const [avatar, set] = usePreference(Avatar);
	const { t } = useMessages(messages);
	const action = useAction();
	const input = useRef<HTMLInputElement>(null);
	const [refusal, setRefusal] = useState<string>();
	const has = isPicture(avatar);
	const chosen = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.currentTarget.files?.[0];
		// The same file may be chosen again after a Remove.
		event.currentTarget.value = "";
		if (file === undefined) return;
		setRefusal(undefined);
		void squared(file).then(
			(picture) => action.run((ctx) => set(picture, ctx)),
			() => setRefusal(t("notPicture")),
		);
	};
	return (
		<>
			<ValueRow
				control={
					<Stack align="center" direction="row" gap="small">
						{has ? <img alt="" className={styles.preview} src={avatar} /> : null}
						<input accept="image/*" className={styles.file} onChange={chosen} ref={input} tabIndex={-1} type="file" />
						<Button
							data-instrument-avatar-choose=""
							disabled={action.pending}
							hierarchy="secondary"
							onClick={() => input.current?.click()}
						>
							{has ? t("change") : t("choose")}
						</Button>
						{has ? (
							<Button
								data-instrument-avatar-remove=""
								disabled={action.pending}
								hierarchy="tertiary"
								onClick={() => {
									setRefusal(undefined);
									void action.run((ctx) => set("", ctx));
								}}
							>
								{t("remove")}
							</Button>
						) : null}
					</Stack>
				}
				data={{ "data-preference-avatar": has ? "set" : "none" }}
				description={description}
				label={label}
			/>
			<ErrorLine text={refusal ?? action.error} />
		</>
	);
}
