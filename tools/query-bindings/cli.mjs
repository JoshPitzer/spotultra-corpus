import { runCheck } from "../shared/check-command.mjs";
import { check } from "./check.mjs";
import { settings } from "./config.mjs";

runCheck(check, settings.cli);
