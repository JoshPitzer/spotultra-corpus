import { checkBindings } from "./check.mjs";
import { checkJobExecution } from "./job-execution.mjs";
import { checkRefreshExecution } from "./refresh-execution.mjs";
import { checkItemDiagnostics } from "./item-diagnostics.mjs";
import { checkAbsence } from "./absence.mjs";
import { checkSchedules } from "./schedules.mjs";
import { checkDeployment } from "./deployment.mjs";
import { checkQueries } from "./queries.mjs";
import { checkResponses } from "./responses.mjs";
import { checkShortcuts } from "./shortcuts.mjs";
import { checkDiagnostics } from "./diagnostics.mjs";

console.log(JSON.stringify({
  ...checkBindings(),
  ...checkJobExecution(),
  ...checkRefreshExecution(),
  ...checkAbsence(),
  ...checkItemDiagnostics(),
  ...checkSchedules(),
  ...checkDeployment(),
  ...checkQueries(),
  ...checkResponses(),
  ...checkShortcuts(),
  ...checkDiagnostics(),
}));
