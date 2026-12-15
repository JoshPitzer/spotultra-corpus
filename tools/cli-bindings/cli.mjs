import { checkBindings } from "./check.mjs";
import { checkRefreshExecution } from "./refresh-execution.mjs";
import { checkJobExecution } from "./job-execution.mjs";

console.log(JSON.stringify({ ...checkBindings(), ...checkJobExecution(), ...checkRefreshExecution() }));
