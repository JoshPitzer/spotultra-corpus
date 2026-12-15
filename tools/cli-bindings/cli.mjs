import { checkBindings } from "./check.mjs";
import { checkJobExecution } from "./job-execution.mjs";

console.log(JSON.stringify({ ...checkBindings(), ...checkJobExecution() }));
