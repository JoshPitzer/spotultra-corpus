import { tokens } from "./tokens.mjs";

export function fragments(text, patterns) {
  return text.split(patterns.ellipsis).map((part) => tokens(part, patterns)).filter((part) => part.length > 0);
}

export function sentences(text, patterns) {
  return text.split(patterns.sentenceBreak).map((sentence) => fragments(sentence, patterns)).filter((parts) => parts.length > 0);
}
