import { cardAgreementCheck } from "./card-agreement.mjs";
import { cardPathCheck } from "./card-path.mjs";
import { cardWriteFlagCheck } from "./card-write-flag.mjs";
import { cardsCheck } from "./cards.mjs";
import { contractControlsCheck } from "./contract-controls.mjs";
import { contractPathCheck } from "./contract-path.mjs";
import { deprecationCheck } from "./deprecation.mjs";
import { documentsCheck } from "./documents.mjs";
import { enumDeprecatedValuesCheck } from "./enum-deprecated-values.mjs";
import { enumRegisterCheck } from "./enum-register.mjs";
import { executionIdentityCheck } from "./execution-identity.mjs";
import { fileSetCheck } from "./file-set.mjs";
import { identifiersCheck } from "./identifiers.mjs";
import { indexCheck } from "./index-entries.mjs";
import { itemDefinitionsCheck } from "./item-definitions.mjs";
import { namesByOpeningCheck } from "./names-by-opening.mjs";
import { principalPointersCheck } from "./principal-pointers.mjs";
import { retiredReferencesCheck } from "./retired-references.mjs";
import { retiredStatementCheck } from "./retired-statement.mjs";
import { retirementCheck } from "./retirement.mjs";
import { citationsCheck } from "./references/citations.mjs";
import { enumMappingCheck } from "./references/enum-mapping.mjs";
import { enumRefsCheck } from "./references/enum-refs.mjs";
import { enumUsageCheck } from "./references/enum-usage.mjs";
import { routingCheck } from "./routing.mjs";
import { serviceRefusalsCheck } from "./service-refusals.mjs";
import { sourceRequirementsCheck } from "./source-requirements.mjs";
import { sourceSpecsCheck } from "./source-specs.mjs";
import { valueDirectoryCheck } from "./value-directory.mjs";

export const checks = [
  indexCheck,
  retirementCheck,
  deprecationCheck,
  sourceSpecsCheck,
  sourceRequirementsCheck,
  routingCheck,
  fileSetCheck,
  documentsCheck,
  contractPathCheck,
  contractControlsCheck,
  namesByOpeningCheck,
  executionIdentityCheck,
  valueDirectoryCheck,
  enumRefsCheck,
  enumUsageCheck,
  enumMappingCheck,
  enumRegisterCheck,
  enumDeprecatedValuesCheck,
  citationsCheck,
  cardsCheck,
  cardAgreementCheck,
  cardPathCheck,
  cardWriteFlagCheck,
  retiredStatementCheck,
  retiredReferencesCheck,
  serviceRefusalsCheck,
  itemDefinitionsCheck,
  principalPointersCheck,
  identifiersCheck,
];
