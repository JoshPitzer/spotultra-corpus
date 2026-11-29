import { fieldOf } from "./json-values.mjs";

export const directoryRecords = (document, keys) => fieldOf(document, keys.members);

export const recordAddress = (record, keys) => fieldOf(record, keys.address);
