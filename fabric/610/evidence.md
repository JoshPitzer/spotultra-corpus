---
plane: Fabric
spotultra_id: "610"
operation_id: BackgroundJobs_RunOnDemandSparkJobDefinition
capability: fabric-jobs/background-jobs/run-spark-job-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 610 — BackgroundJobs_RunOnDemandSparkJobDefinition

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "610"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

Summary: "Run on-demand Spark job definition job instance." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].summary`)

The URL for this API has been updated to include the job type as part of the path, replacing the previous use of a query parameter. For backward compatibility, invocations using the query parameter are still supported. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].description`)

Required Delegated Scopes: SparkJobDefinition.Execute.All or Item.Execute.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].description`)

URI parameters: `sparkJobDefinitionId` (path, required, uuid) — "The Spark job definition item ID." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].parameters[0].description`)

Responses: `202 Accepted` — "Request accepted, job execution is in progress." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses["202"].description`) Headers: `Location` (string, "The URL to the job instance resource." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses["202"].description`)), `Retry-After` (integer, "The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses["202"].description`)). `429 Too Many Requests` — "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses["429"].description`) Other status codes (`ErrorResponse`) common error codes: MissingMinimalPermissions ("The caller does not have sufficient permissions to run job instance." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses.default.description`)), InvalidJobType ("The requested job type is invalid." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses.default.description`)), TooManyRequestsForJobs ("The caller is making to many run on-demand job requests." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses.default.description`)), ItemNotFound ("Requested item id not found." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"]["post"].responses.default.description`)).
`ExecutionData`: "ExecutionData for spark job definition run if customer wants to override default values." (`definitions["sparkjobdefinition.ExecutionData"].description`) Fields: `executableFile` (string) — "Executable main file to be used. The path must be an abfs path." (`definitions["sparkjobdefinition.ExecutionData"].properties.executableFile.description`); `mainClass` (string) — "Main class name to be used. This is not needed for python and r executable files." (`definitions["sparkjobdefinition.ExecutionData"].properties.mainClass.description`); `commandLineArguments` (string) — "Command line arguments. The arguments are space separated" (`definitions["sparkjobdefinition.ExecutionData"].properties.commandLineArguments.description`); `additionalLibraryUris` (string[]) — "List of additional library paths needed for execution." (`definitions["sparkjobdefinition.ExecutionData"].properties.additionalLibraryUris.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/run-spark-job-definition.md

"To run, a Spark job definition must have a main definition file and a default lakehouse context." (prerequisite for any run, on-demand or scheduled).

"For a manual run, the account of the currently logged in user is used to submit the job. For a run triggered by a schedule, the account of the user who created the schedule plan is used to submit the job."

Once submitted, a running job can be canceled by selecting "Cancel active run" from the item.

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/background-jobs/run-on-demand-spark-job-definition

Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — Yes.

Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances`

Request body: optional. Sending none runs the job with the item's saved settings, and an `executionData` object (type `ExecutionData`, whose `executableFile`, `mainClass`, `commandLineArguments` and `additionalLibraryUris` fields are quoted from the spec above) overrides them for this run. Its `defaultLakehouseId` and `environmentId` (both `ItemReferenceById`) choose the run's default lakehouse and its environment, and Spark settings are applied through the environment.

Sample response for both the no-body and with-body examples returns status 202 with a `Retry-After` header.

### https://learn.microsoft.com/en-us/fabric/data-engineering/run-spark-job-definition

A Spark job definition can be run in two ways: manually (selecting Run from the item), or on a schedule configured on the item's Settings tab.

After a run is submitted, a new row appears under the Runs tab showing near real-time status, and whether the run kind is manual or scheduled.

The job definition retains a snapshot of the state it was run with (main definition file, reference file, command-line arguments, referenced lakehouse, and Spark properties), which can be restored, opened, or saved as a new Spark job definition.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, several jobs were run with settings of their own for that run, some with one setting and some with several. Four of these runs were of one job that wrote down what it used, and its definition was the same before and after.

- Runs without `executableFile` used the job's own file.
- Runs without `commandLineArguments` used the job's own arguments.
- Runs without `additionalLibraryUris` used the job's own libraries.
- Runs without `environmentId` used the job's own environment.
- Runs without `defaultLakehouseId` used the job's own default lakehouse.
- Two runs differed only in the list of libraries. The one that sent a list without the modules the script imports failed. A run whose list also named the job's own two files, by their paths under `Libs/` in the job's folder in OneLake, completed. So the list replaces the job's own.
- A plain file name as the main file was accepted, and the run failed because the path was not absolute.
- A main class sent for a run of a `.jar` job was used in place of the job's own.
- The arguments of a run are split at every space, quotes or not (`items/definition/1/evidence.md`).

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/jobs/sparkjob/instances"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+executionData.environmentId.variableReference]`
- `body.members[+executionData.defaultLakehouseId.variableReference]`
- `body.discriminators[executionData.environmentId.referenceType].branches[+ByVariable]`
- `body.discriminators[executionData.defaultLakehouseId.referenceType].branches[+ByVariable]`

## Operation note

What the note says about the driver log is recorded in the evidence card of Fabric 930.
