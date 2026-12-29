import { classes, exclusion, matching } from "./config/policy.mjs";

export const CLASSES = Object.values(classes);
export const RELEASED_ROUTE = matching.releasedRoute;
export const EXCLUDED = exclusion.class;
