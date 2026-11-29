import { loadDocumentation } from "./documentation.mjs";
import { loadReference } from "./reference.mjs";
import { windowSet } from "./windows.mjs";

export function loadSources(options, config, specs) {
  const size = config.shared_run_tokens;
  return {
    documentation: options.docs ? loadDocumentation(options.docs, config.documentation.root, config.patterns, config) : null,
    reference: options.reference ? loadReference(options.reference, config.patterns, size) : null,
    specWindows: options.reference ? windowSet(specs.flatMap((spec) => spec.texts), size) : null,
  };
}
