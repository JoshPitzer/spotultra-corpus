import path from "node:path";
import { listDirectory, typeOf } from "./file-system.mjs";

const unsafeSegments = new Set(["", ".", ".."]);

export function createPathProbe(root, isLocalOnly) {
  const listings = new Map();
  const listing = (relative) => {
    if (!listings.has(relative)) {
      const directory = path.join(root, relative);
      const entries = typeOf(directory) === "directory" ? listDirectory(directory) : [];
      listings.set(relative, new Map(entries.map((entry) => [entry.name, entry.type])));
    }
    return listings.get(relative);
  };
  return (relative) => {
    const wantsDirectory = relative.endsWith("/");
    const segments = (wantsDirectory ? relative.slice(0, -1) : relative).split("/");
    if (segments.some((segment) => unsafeSegments.has(segment))) return undefined;
    if (isLocalOnly(segments.join("/"))) return undefined;
    let parent = "";
    let type;
    for (const segment of segments) {
      type = listing(parent).get(segment);
      if (type === undefined) return undefined;
      parent = parent === "" ? segment : `${parent}/${segment}`;
    }
    return wantsDirectory && type !== "directory" ? undefined : type;
  };
}
