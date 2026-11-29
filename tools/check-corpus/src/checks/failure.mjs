import { say } from "../diagnostics.mjs";
export const failure = (code, file, message) => ({ code, file, message });

export const shown = (value) => (value === undefined ? say("absent") : JSON.stringify(value));

export const diagnostic = (code, file, values) => failure(code, file, say(code, values));
