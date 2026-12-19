import { fileURLToPath } from "node:url";
import { releaseSwitches } from "../../upstream-refresh/lib/config/release.mjs";
import { applyCorpusLayout } from "./corpus/layout-settings.mjs";
import { deprecationSettings, retirementSettings } from "../../shared/retirement/settings.mjs";
import { readText } from "./corpus/file-system.mjs";

const configFile = fileURLToPath(new URL("../config.json", import.meta.url));

const readJson = (file) => JSON.parse(readText(file));

export function loadConfig(file = configFile) {
  const config = readJson(file);
  const layout = readJson(new URL("../../shared/corpus-layout/config.json", import.meta.url));
  const manifest = readJson(new URL("../../derive-value-sources.manifest.json", import.meta.url));
  applyCorpusLayout(config, layout, manifest.vocabularies.rules_file);
  const contract = {
    ...config.generated_contract_format,
    ...config.operation.contract_keys,
    enum_ref: config.enum.ref_key,
    enum_values: config.enum.definition_keys.values,
  };
  config.operation.contract_keys = contract;
  config.source_requirements.keys = { ...config.source_requirements.keys, ...contract };
  config.contract_controls.keys = { ...config.contract_controls.keys, ...contract };
  config.operation.selector_plane = readJson(new URL("../../update-operations/config.json", import.meta.url)).corpus.selectorPlane;
  config.operation.release_flag.names = releaseSwitches();
  return { ...config, retirement: retirementSettings(file, readJson, config, layout.paths), deprecation: deprecationSettings(file, readJson, config) };
}
