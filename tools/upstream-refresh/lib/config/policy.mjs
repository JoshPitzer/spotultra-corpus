import { maintained } from "./data.mjs";

const policy = maintained("../../policy.json");

export const { display, transport, sourceKinds, formats, matching, classes, replacement, aspects, errorAspect, exclusion, documents, layout, pages, readingTexts, documentSyntax, arguments: argumentRules } = policy;
