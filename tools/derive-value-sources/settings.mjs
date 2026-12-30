import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { releaseSwitches } from "../upstream-refresh/lib/config/release.mjs";
import { diagnostic, validateDerivationPolicy } from "./policy.mjs";

export const SCRIPT_FILE = fileURLToPath(new URL("../derive-value-sources.mjs", import.meta.url));
export const MODULE_DIRECTORY = fileURLToPath(new URL(".", import.meta.url));
export const MANIFEST_FILE = path.join(path.dirname(SCRIPT_FILE), "derive-value-sources.manifest.json");
export const CONFIG_FILE = path.join(path.dirname(SCRIPT_FILE), "derive-value-sources.config.json");
export const LAYOUT_FILE = fileURLToPath(new URL("../shared/corpus-layout/config.json", import.meta.url));
export const LAYOUT = JSON.parse(readFileSync(LAYOUT_FILE, "utf8"));
export const SWAGGER_FILE = fileURLToPath(new URL("../shared/swagger/config.json", import.meta.url));
export const JOB_CONFIG_FILE = fileURLToPath(new URL("../job-tracking/config.json", import.meta.url));
export const UPDATER_CONFIG_FILE = fileURLToPath(new URL("../update-operations/config.json", import.meta.url));
const tracking = JSON.parse(readFileSync(JOB_CONFIG_FILE, "utf8"));
export const LIFECYCLE = tracking.lifecycle;
export const LOCATION_HEADER = tracking.target.header;
export const PATH_BINDING = tracking.addresses.scope + tracking.addresses.separator;
export const HEADER_BINDING = tracking.addresses.header;
export const PUBLISHED_CONTRACT = JSON.parse(readFileSync(UPDATER_CONFIG_FILE, "utf8")).contract;
export const TEMPLATE_FILE = fileURLToPath(new URL("../shared/template.mjs", import.meta.url));
export const SWAGGER = JSON.parse(readFileSync(SWAGGER_FILE, "utf8"));
export const CONFIG = JSON.parse(readFileSync(CONFIG_FILE, "utf8"));
validateDerivationPolicy(CONFIG, LAYOUT);
export const { array_marker: ARRAY, member_separator: DOT, response_prefix: RESPONSE, header_prefix: HEADER } = CONFIG.addresses;
export const SUCCESS_STATUS = new RegExp(CONFIG.success_status);
export const NEVER_RETURNED = CONFIG.never_returned.map((entry) => new RegExp(entry.pattern, entry.flags));
export const ORDERED = CONFIG.ordered_conditions;
export const CHILD = CONFIG.child_lists;
export const CONTENT = CONFIG.content;
export const MATCH_ON = CONFIG.match_on;
export const TEXT_COMPARE = CONFIG.whole_value_compare;
export const PLANE_DIRECTORY = Object.fromEntries(LAYOUT.planes.map(({ directory, name }) => [name, directory]));
const REPOSITORY_ROOT = path.resolve(path.dirname(SCRIPT_FILE), "..");
export const DEFAULT_CORPUS = REPOSITORY_ROOT;
export const SPEC_PREFIX = `${LAYOUT.paths.authoring}/`;
export const DEFAULT_SOURCES = path.join(REPOSITORY_ROOT, LAYOUT.paths.authoring);
export const DEFAULT_RULINGS = path.join(REPOSITORY_ROOT, CONFIG.corpus_inputs.rulings);
export const NUMERIC_NAME = new RegExp(CONFIG.corpus_inputs.numeric_name_pattern);
export const RULING_GROUPS = Object.keys(CONFIG.input_format.ruling_groups);
export const RULING_REPORT_ORDER = [...RULING_GROUPS].sort((a, b) => CONFIG.input_format.ruling_groups[a] - CONFIG.input_format.ruling_groups[b]);
export const PARAMETERS = Object.fromEntries(PUBLISHED_CONTRACT.parameterSections);
export const PARAMETER_LOCATIONS = new Map(PUBLISHED_CONTRACT.parameterSections.map(([where, section]) => [section, where]));
export const SECTIONS = [...PARAMETER_LOCATIONS.keys(), "body"];
export const RELEASE_SWITCHES = releaseSwitches();
export const PREVIEW_MARK = new RegExp(`\\((?:${RELEASE_SWITCHES.join("|")})\\)`, "i");
export const IDENTITY_NAME = new RegExp(CONFIG.identity.name_pattern);

export function publishedRulesName(manifest) {
  const names = manifest.vocabularies?.rules_file;
  const file = names?.[0];
  const name = typeof file === "string" ? path.posix.basename(file) : file;
  if (!Array.isArray(names) || names.length !== 1 || typeof name !== "string" || !name ||
      (file !== name && file !== `planning/${name}`) ||
      /[\\/]/.test(name) || name === "." || name === ".." ||
      [LAYOUT.paths.index, LAYOUT.paths.enumRegister].includes(name)) {
    throw new Error(diagnostic(CONFIG.messages.failure_detail, "manifest_invalid", "rules_file"));
  }
  return file;
}
