---
plane: Fabric
spotultra_id: "596"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 596 — LivySessions_List_Livy_Sessions_(beta)

## Spec source

`tools/sources/authoring/spark/actions/workspace-livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "596"` on the Fabric plane.

Note: as with sibling 595, the spec's own parameter list for this operation additionally declares a required path parameter named `sparkJobDefinitionId` and permission/scope text referring to "read permissions for the spark job definition" — but this record's own `x-spotultra-full-path` and URL template (`/v1/workspaces/{workspaceId}/spark/livySessions?beta=true`) contain no `{sparkJobDefinitionId}` segment; only `workspaceId` appears in the path. The cited Microsoft documentation page below, whose interface matches this record's path exactly, confirms the operation takes only `workspaceId` (plus query parameters) and describes a workspace-role permission, not a spark-job-definition-scoped one.

## Documentation sources

### `tools/sources/authoring/spark/actions/workspace-livy-sessions.json` (spec record)

Returns a list of livy sessions from the specified workspace (beta). (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].summary`)
Note: this API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].description`)
Permissions: the caller must have viewer or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].description`)
URI Parameters: `workspaceId` (path, required, uuid); `beta` (query, required, boolean); `continuationToken` (query, optional); `endDateTime` (query, optional, date-time) — "Ended date time filter... in UTC, using the YYYY-MM-DDTHH:mm:ssZ format." (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].parameters[3].description`); `state` (query, optional, string) — "The state of the session. Possible values are: NotStarted, InProgress, Cancelled, Failed, Succeeded, Unknown." (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].parameters[5].description`); `submittedDateTime` (query, optional, date-time) — "Submitted date time filter..." (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].parameters[2].description`); `submitter.Id` (query, optional, uuid) — "The GUID value of the user who submitted the session." (`paths["/v1/workspaces/{workspaceId}/spark/livySessions?beta=true"]["get"].parameters[4].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/livy-sessions/list-livy-sessions(beta)

When calling this API, callers must specify `true` as the value for the query parameter `beta`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/livySessions?beta={beta}`, with optional parameters `submittedDateTime`, `endDateTime`, `submitter.Id`, `state`, and `continuationToken`.
Response schema `LivySessions` (same as the non-beta version): `continuationToken`, `continuationUri`, `value` (array of `LivySession`).
The sample response shows an `itemType` of `Spark`, which is not one of the contract's listed `itemType` values (`Lakehouse`, `Notebook`, `SparkJobDefinition`), and a returned `LivySession` carrying the optional Spark-compute members `driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, `dynamicAllocationMaxExecutors` (integers) and `isDynamicAllocationEnabled` (boolean).
429 response returns a `Retry-After` header.
Common error: `UnknownError` — an error occurred.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a Spark job that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

The filter `state` does not find such a session reliably. With `Not Started` the request was refused with 400. With `NotStarted` the list held the session in the first seconds of its wait; after that it came back empty, while Fabric 423 without a filter still showed the session as `Not Started`.

## Upstream change

The spec copy was brought to `spark/swagger.json` paths["/workspaces/{workspaceId}/spark/livySessions?beta=true"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
