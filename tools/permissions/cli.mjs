import { repositoryRoot } from "../update-operations/lib/config.mjs";
import settings from "./config.json" with { type: "json" };
import { syncPermissions } from "./identities.mjs";

const [mode, ...extra] = process.argv.slice(2);
if (!["build", "check"].includes(mode) || extra.length) throw new Error(settings.cli.usage);
console.log(JSON.stringify(syncPermissions(repositoryRoot, mode)));
