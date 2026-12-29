import { loadCorpus } from "../../derive-value-sources/corpus.mjs";
import { derive } from "../../derive-value-sources/derive.mjs";
import { loadManifest } from "../../derive-value-sources/manifest.mjs";
import { loadRulings } from "../../derive-value-sources/rulings.mjs";
import { MANIFEST_FILE, publishedRulesName } from "../../derive-value-sources/settings.mjs";
import { loadSourceSpecs } from "../../derive-value-sources/source-specs.mjs";
import { check } from "../../derive-value-sources/validation.mjs";

export function derivationOf(corpus) {
  const manifest = loadManifest(MANIFEST_FILE);
  const loaded = loadCorpus(corpus.root);
  return () => {
    const rulings = loadRulings(corpus.file("tools", "rulings", "value-source-rulings.json"), manifest.vocabularies.kind);
    const documents = derive(loaded, rulings, loadSourceSpecs(corpus.file("tools", "sources", "authoring"), loaded), publishedRulesName(manifest));
    return { documents, failures: () => check(loaded, rulings, documents, manifest) };
  };
}
