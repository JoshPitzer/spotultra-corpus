---
plane: Fabric
spotultra_id: "612"
operation_id: LivySessions_GetLivySession
capability: spark/spark-job-definition-livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 612 — LivySessions_GetLivySession

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "612"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` (spec record)

"Returns properties of the specified livy session." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}"]["get"].summary`)
Permissions: "The caller must have *read* permissions for the spark job definition." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}"]["get"].description`)
Required Delegated Scopes: "SparkJobDefinition.Read.All or SparkJobDefinition.ReadWrite.All or Item.Read.All or Item.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/livy-sessions/get-livy-session

Title: Get Livy Session, in the Livy Sessions operation group.
No beta variant of this Get operation exists in the documentation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Path parameter `livyId` identifies the specific Livy session (or Livy batch) to retrieve, in addition to `workspaceId` and `sparkJobDefinitionId`.
Response schema is a single `LivySession` object with the same fields documented for entries in the list operations: `sparkApplicationId`, `state`, `livyId`, `origin`, `attemptNumber`, `maxNumberOfAttempts`, `livyName`, `submitter`, `item`, `itemType`, `itemName`, `jobType`, `submittedDateTime`, `startDateTime`, `endDateTime`, durations, `jobInstanceId`, `creatorItem`, `isHighConcurrency`, `cancellationReason`, `capacityId`, `operationName`, `consumerId`, `runtimeVersion`, `livySessionItemResourceUri`, and compute sizing fields (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, dynamic allocation flags).

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a Spark job that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+item.variableReference]`
- `response.variants[200].members[+creatorItem.variableReference]`

## Operation note

What the note says about the driver log is recorded in the evidence card of Fabric 930.
