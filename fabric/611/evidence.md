---
plane: Fabric
spotultra_id: "611"
operation_id: LivySessions_ListLivySessions
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 611 — LivySessions_ListLivySessions

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "611"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` (spec record)

"Returns a list of livy sessions from the specified item identifier. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions"]["get"].description`)
Permissions: "The caller must have *read* permissions for the spark job definition." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions"]["get"].description`)
Required Delegated Scopes: "SparkJobDefinition.Read.All or SparkJobDefinition.ReadWrite.All or Item.Read.All or Item.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/livy-sessions/list-livy-sessions

Title: the List Livy Sessions page of the Livy Sessions group.
No beta or deprecation notice appears on this page — this is the stable version.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response schema `LivySessions` is a paginated `value` array of `LivySession` objects, each carrying fields such as `sparkApplicationId`, `state`, `livyId`, `origin`, `attemptNumber`, `livyName`, `submitter`, `item`, `itemType`, `itemName`, `jobType`, `submittedDateTime`, `startDateTime`, `endDateTime`, durations, `capacityId`, `operationName`, `runtimeVersion`, and compute sizing fields (`driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, dynamic allocation flags).
Only a `continuationToken` query parameter is documented for this stable version; no additional filter parameters (date range, state, submitter) are present.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a Spark job that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
