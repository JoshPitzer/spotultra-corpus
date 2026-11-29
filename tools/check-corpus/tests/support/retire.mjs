import { editJson, editText, removePath } from "./fixture-corpus.mjs";

export const marker = (changes = {}) => ({
  removed_on: null,
  evidence: "Microsoft no longer publishes the beta list of things.",
  replaced_by: [{ operation: "fabric/1" }],
  ...changes,
});

export const statement = "Retired: Microsoft no longer publishes this operation. Use fabric/1 (`Things_List`) instead.";

export function setMarker(root, key, retired) {
  const [plane, id] = key.split("/");
  editJson(root, "index.json", (index) => {
    index.ids[plane][id].retired = retired;
    return index;
  });
}

export function retire(root, key = "fabric/2", retired = marker()) {
  setMarker(root, key, retired);
  removePath(root, `${key}/operation-contract/operation-contract-value-directory.json`);
  removePath(root, `${key}/operation-contract/operation-contract-value-source.json`);
  editText(root, `${key}/what-it-does.md`, (text) => `${text}\n## What it does\n\n${statement}\n\nMore detail follows.\n`);
}
