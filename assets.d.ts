// Files imported as their served address (`import url from "./x.mp3?url"`).
declare module "*?url" {
	const url: string;
	export default url;
}
