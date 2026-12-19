import { repositoryRoot } from "../update-operations/lib/config.mjs";
import { syncPermissions } from "./identities.mjs";

const [mode, ...extra] = process.argv.slice(2);
if (!["build", "check"].includes(mode) || extra.length) throw new Error("Usage: node tools/permissions/cli.mjs build|check");
console.log(JSON.stringify(syncPermissions(repositoryRoot, mode)));
