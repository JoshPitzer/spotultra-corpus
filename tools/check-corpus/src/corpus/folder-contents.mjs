const parentsOf = (file) => {
  const parts = file.split("/");
  return parts.slice(1).map((_, position) => parts.slice(0, position + 1).join("/"));
};

export function compareFolder(tree, folder, expectedFiles, traversedFiles = []) {
  const expected = new Set(expectedFiles);
  const expectedDirectories = new Set([...expectedFiles, ...traversedFiles].flatMap(parentsOf));
  const missing = expectedFiles
    .map((file) => `${folder}/${file}`)
    .filter((file) => tree.typeOf(file) !== "file");
  const unexpected = [];
  const visit = (directory) => {
    for (const entry of tree.childrenOf(directory)) {
      const inner = entry.path.slice(folder.length + 1);
      if (entry.type === "file" && expected.has(inner)) continue;
      if (entry.type === "directory" && expectedDirectories.has(inner)) visit(entry.path);
      else unexpected.push(entry.path);
    }
  };
  visit(folder);
  return { missing, unexpected };
}
