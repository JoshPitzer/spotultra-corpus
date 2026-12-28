---
plane: Fabric
spotultra_id: "515"
operation_id: BackgroundJobs_RunOnDemandNotebook
capability: notebook/run/run
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 515 — BackgroundJobs_RunOnDemandNotebook

## Spec source

`tools/sources/authoring/notebook/actions/run.json` — the operation located by `"x-spotultra-spotultra-id": "515"` on the Fabric plane. This file contains exactly one operation.

## Documentation sources

### `tools/sources/authoring/notebook/actions/run.json` (spec record)

"Run on-demand notebook job instance." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false"]["post"].summary`)
Note: "This API is a release version of a beta version due to be deprecated on April 1, 2028. When calling this API - callers must set the query parameter `beta` to the value `false`." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false"]["post"].description`)
Required Delegated Scopes: Notebook.Execute.All or Item.Execute.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false"]["post"].description`)
202 Accepted: "Request accepted, job execution is in progress," (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false"]["post"].responses["202"].description`) with headers `Location` (URL to the job instance resource) and `Retry-After` (seconds to wait before the first status poll).
`parameters`: "Note: parameter names are case-insensitive, but the casing must match the parameter name used in the code cell." (`definitions["notebook.RunNotebookRequest"].properties.parameters.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/background-jobs/run-on-demand-notebook

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta={beta}`, confirming the path, both path parameters (`workspaceId`, `notebookId`, both required uuids), and the required boolean query parameter `beta` (must be `false` to use the release version).
Request body (`RunNotebookRequest`, optional): `executionData` — one of `RunSparkNotebookExecutionData`, `RunJupyterNotebookExecutionData`, `RunDataWarehouseNotebookExecutionData`, each carrying a `compute` discriminator (`Spark`, `Jupyter`, `DataWarehouse`) whose value must be the one for the language the notebook is written in, plus an optional `computeConfiguration` (session name, cores, memory, mount points, default lakehouse, attached environment, Spark-specific settings such as `driverMemory`, `executorCores`, `numExecutors`, `jars`, `pyFiles`, instance pool, high-concurrency options); and `parameters` — an array of per-run `Parameter` objects (`name`, `type`, `value`), with the casing rule for their names given in the spec record above.
Examples confirm these request shapes: no body, a Spark body, a Jupyter body, a Data Warehouse body, and a body with `parameters` plus `executionData`.
429 Too Many Requests: rate limit exceeded, `Retry-After` header returned.
Other documented error codes: `MissingMinimalPermissions`, `InvalidJobType`, `TooManyRequestsForJobs`, `ItemNotFound`, `ComputeTypeMismatch`.

For context, not as a disambiguation target: `tools/sources/authoring/fabric-jobs/actions/item-jobs.json` separately defines `JobScheduler_RunOnDemandItemJob` (spotultra id 370, `POST /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances`), a generic run-on-demand endpoint that takes any Fabric item type plus a `jobType` path parameter, rather than the notebook-specific path and notebook-specific execution-data schema used by this operation. It lives in a different action file, so it is not a same-file sibling of this operation. No other operation in the inventory shares the operationId `BackgroundJobs_RunOnDemandNotebook`, and no separate beta/non-beta variant of it exists under a different spotultra id — the beta transition for this operation is expressed as a single endpoint with a required `beta` query parameter, not as two separate operations.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}/jobs/execute/instances?beta=false"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+executionData.computeConfiguration.name]`
- `body.members[+executionData.computeConfiguration.numCores]`
- `body.members[+executionData.computeConfiguration.mountPoints]`
- `body.members[+executionData.computeConfiguration.defaultLakehouse.itemId]`
- `body.members[+executionData.computeConfiguration.defaultLakehouse.workspaceId]`
- `body.members[+executionData.computeConfiguration.defaultLakehouse.referenceType]`
- `body.members[+executionData.computeConfiguration.attachedEnvironment.itemId]`
- `body.members[+executionData.computeConfiguration.attachedEnvironment.workspaceId]`
- `body.members[+executionData.computeConfiguration.attachedEnvironment.referenceType]`
- `body.members[+executionData.computeConfiguration.driverCores]`
- `body.members[+executionData.computeConfiguration.driverMemory]`
- `body.members[+executionData.computeConfiguration.executorCores]`
- `body.members[+executionData.computeConfiguration.executorMemory]`
- `body.members[+executionData.computeConfiguration.numExecutors]`
- `body.members[+executionData.computeConfiguration.jars]`
- `body.members[+executionData.computeConfiguration.pyFiles]`
- `body.members[+executionData.computeConfiguration.files]`
- `body.members[+executionData.computeConfiguration.archives]`
- `body.members[+executionData.computeConfiguration.sparkProperties]`
- `body.members[+executionData.computeConfiguration.instancePool.name]`
- `body.members[+executionData.computeConfiguration.instancePool.type]`
- `body.members[+executionData.computeConfiguration.instancePool.id]`
- `body.members[+executionData.computeConfiguration.instancePool.maxClustersToHydrateLimit]`
- `body.members[+executionData.computeConfiguration.highConcurrencyModeOptions.enabled]`
- `body.members[+executionData.computeConfiguration.highConcurrencyModeOptions.sessionTag]`
- `body.discriminators`

## Service behaviour

The spec copy types the value of a notebook parameter as an object, with the same definition as the general item job run (fabric/370). There, plain texts and whole numbers were accepted on 2026-12-24 (UTC), in a development tenant, for jobs of a user data function. The contract therefore takes a plain value.

This operation took parameters on 2026-12-28 (UTC), in a development tenant, for notebooks on Spark and in plain Python: `Text`, `Integer`, `Number` and `Boolean`, each as a plain value. `Automatic` was refused at the start with 400 `InvalidJobParameters`. With `DateTime` and with `Guid` the start was accepted and the run failed with `InvalidRequest`, whose text names those four types as the only ones supported. `VariableReference` works all the same: with `$(/**/<library>/<variable>)` for a text variable, a notebook in plain Python got the variable's text. A text that is no reference was refused. This type was not tried on Spark. In plain Python, a parameter whose spelling differs from the variable in upper or lower case was ignored, and the run completed.

Without `compute`, each run used the notebook's own kernel: Spark, plain Python or T-SQL.

On a pool of Medium nodes, `driverCores` 16 was refused with `SparkSettingsInvalidDriverCores` and the upper limit 8. On a pool of Large nodes it ran, with 112g. `driverMemory` 112g on a pool of Medium nodes, sent without cores, was accepted at the start, and the run then failed with `SparkSettingsInvalidDriverMemory` and the upper limit 56.

## Operation note

What the note says about the tagged cell and about a notebook in SQL is recorded in the evidence of item definition 28, what it says about the text a run returns in the evidence card of Fabric 514, and the limits of the three node sizes in the evidence of item definition 12. What the note says about the driver log is recorded in the evidence card of Fabric 929.
