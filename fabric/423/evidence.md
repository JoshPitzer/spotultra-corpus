---
plane: Fabric
spotultra_id: "423"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

## Spec source

`tools/sources/authoring/lakehouse/actions/livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "423"` on the Fabric plane.

Note: the spec's own `description` field for this operation names "spark job definition" permissions and scopes (`SparkJobDefinition.Read.All` etc.), which does not match this operation's actual path or item type — it is Lakehouse-scoped. The content below uses the Lakehouse-scoped wording, matching the live Microsoft documentation page and this operation's real path (`/lakehouses/{lakehouseId}/livySessions?beta=true`), not the spec's mislabeled text.

## Documentation sources

### `tools/sources/authoring/lakehouse/actions/livy-sessions.json` (spec record)

Returns a list of livy sessions from the specified item identifier (beta). (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true"]["get"].summary`)
Note: this API is part of a Beta release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true"]["get"].description`)
Permissions: the caller must have *read* permissions for the lakehouse. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true"]["get"].description`)
Required Delegated Scopes: Lakehouse.Read.All or Lakehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/lakehouse/livy-sessions/list-livy-sessions(beta)

When calling this API, callers must specify `true` as the value for the query parameter `beta`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta={beta}`, with optional parameters `submittedDateTime`, `endDateTime`, `submitter.Id`, `state`, and `continuationToken`.
URI parameters: `beta` (query, required, boolean — must be `true`); `submittedDateTime` (query, optional, date-time — filter by submitted date/time in UTC, `YYYY-MM-DDTHH:mm:ssZ` format); `endDateTime` (query, optional, date-time — filter by ended date/time); `submitter.Id` (query, optional, uuid — the GUID of the user who submitted the session); `state` (query, optional, string — one of `NotStarted`, `InProgress`, `Cancelled`, `Failed`, `Succeeded`, `Unknown`); `continuationToken` (query, optional, string).
Response (`LivySessions`) contains `continuationToken`, `continuationUri`, and a `value` array of `LivySession` objects, with the same fields as the non-beta list operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `SparkCoreItemNotFound` — Lakehouse identifier does not exist; `SparkCoreUnexpectedException` — unhandled exception occurred.
The request is `GET /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions` with the required boolean `beta` query parameter, and its 200 response is identical in shape to the non-beta list operation's response.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a table maintenance that waited for its start had the `state` `Not Started`, with a space, where the specification writes `NotStarted`.

The filter `state` does not find such a session reliably. With `Not Started` the request was refused with 400. With `NotStarted` the list held the session in the first seconds of its wait; after that it came back empty, while the list without a filter still showed the session as `Not Started`.

## Upstream change

The spec copy was brought to `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
