---
plane: Fabric
spotultra_id: "518"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

## Spec source

`tools/sources/authoring/notebook/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "518"` on the Fabric plane. This spec entry's `operationId` is literally `LivySessions_List_Livy_Sessions_(beta)`, its full path is `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true`, and it carries an `x-ms-pageable` extension with `nextLinkName: continuationUri`. Its query parameters are `beta` (required boolean), `submittedDateTime` (optional date-time filter), `endDateTime` (optional date-time filter), `submitter.Id` (optional uuid filter), `state` (optional string filter), and `continuationToken` (optional, for pagination). Its 200 response schema is `spark_definitions.LivySessions`, the same paginated wrapper used by the non-beta list operation (spotultra id 516).

## Documentation sources

### `tools/sources/authoring/notebook/actions/livy-sessions.json` (spec record)

Returns a list of livy sessions from the specified item identifier (beta). (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].summary`)
Note: this API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].description`)
Permissions: the caller must have *read* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].description`)
Required Delegated Scopes: Notebook.Read.All or Notebook.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].description`)
URI parameters: `notebookId` (path, required, uuid); `workspaceId` (path, required, uuid); `beta` (query, required, boolean) — "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].parameters[2].description`); `submittedDateTime` (query, optional, date-time) — "Submitted date time filter. Filter the sessions based on the submitted date time in UTC, using the YYYY-MM-DDTHH:mm:ssZ format." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].parameters[3].description`); `endDateTime` (query, optional, date-time) — "Ended date time filter. Filter the sessions based on the ended date time in UTC..." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].parameters[4].description`); `submitter.Id` (query, optional, uuid) — "The GUID value of the user who submitted the session." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].parameters[5].description`); `state` (query, optional, string) — "The state of the session. Possible values are: `NotStarted`, `InProgress`, `Cancelled`, `Failed`, `Succeeded`, `Unknown`." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].parameters[6].description`); `continuationToken` (query, optional, string).
Responses: `200 OK` returns `LivySessions` — "Returns a list of all livy sessions associated to an itemId." (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"]["get"].responses["200"].description`) `429 Too Many Requests` returns a `Retry-After` header. Other status codes return `ErrorResponse` with common error codes `SparkCoreItemNotFound` and `SparkCoreUnexpectedException`.

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/livy-sessions/list-livy-sessions(beta)

When calling this API, callers must specify `true` as the value for the query parameter `beta`. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta={beta}`, with optional parameters `submittedDateTime`, `endDateTime`, `submitter.Id`, `state`, and `continuationToken`.
The returned `LivySessions.value` array contains the same `LivySession` object shape documented for the non-beta list operation (spotultra id 516) — no additional or missing fields on the session record itself.

### Real distinction from the non-beta list operation (spotultra id 516), confirmed against both documentation pages

Both the stable ([list-livy-sessions](https://learn.microsoft.com/en-us/rest/api/fabric/notebook/livy-sessions/list-livy-sessions)) and this beta contract return the identical `LivySessions` response schema and the identical `LivySession` item shape — there is no difference in what comes back per session. The genuine difference is on the request side: this beta contract requires the `beta=true` query parameter and additionally exposes four optional server-side filter parameters — `submittedDateTime`, `endDateTime`, `submitter.Id`, and `state` — that the stable, non-beta contract does not accept at all (the stable contract's only query parameter is `continuationToken`). Unlike the beta publish-environment contract seen elsewhere in this series, this beta list page carries no documented deprecation date or default-value transition note for its `beta` parameter, and it introduces no change to HTTP response codes (both variants use a synchronous `200 OK` with no long-running-operation pattern).

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, Fabric 516 returned the `state` `Not Started`, with a space, for a session that waited for its start, where the specification writes `NotStarted`. This operation returns the same record. It was not read while a session waited.

The filter `state` refused `Not Started` with 400 `BadRequest`. `NotStarted` was accepted and returned an empty list, with no session waiting.

The page lists driver and executor sizing fields and dynamic-allocation settings for a session. On 2026-12-28 (UTC), in a development tenant, the stable list, Fabric 516, returned none of them, and Fabric 517 did. This operation returns the same record by its page and lists the same sessions, so its card says the same. Its own rows were not examined for these fields.

## Upstream change

The spec copy was brought to `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
