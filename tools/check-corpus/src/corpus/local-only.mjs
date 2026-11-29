export function createLocalOnly(config) {
  const names = new RegExp(config.local_only.names);
  return (relative) =>
    relative.split("/").some((segment) => names.test(segment)) ||
    config.local_only.folders.some((folder) => `${relative}/`.startsWith(folder));
}
