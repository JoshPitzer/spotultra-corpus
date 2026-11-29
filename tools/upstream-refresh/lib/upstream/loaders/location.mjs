export function locationUrl(source, state, file) {
  return source.location.replace("{commit}", state.commit).replace("{file}", file);
}
