---
plane: Fabric
spotultra_id: "595"
operation_id: LivySessions_ListLivySessions
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 595 — LivySessions_ListLivySessions

## Spec source

`tools/sources/authoring/spark/actions/workspace-livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "595"` on the Fabric plane.

Note: the spec's own parameter list for this operation additionally declares a required path parameter named `sparkJobDefinitionId`, and its permissions/scopes text refers to "read permissions for the spark job definition" (`SparkJobDefinition.Read.All or SparkJobDefinition.ReadWrite.All or Item.Read.All or Item.ReadWrite.All`), with default-error text mentioning `SparkCoreItemNotFound`/`SparkCoreUnexpectedException` — but this record's own `x-spotultra-full-path` and the operation's actual URL template (`/v1/workspaces/{workspaceId}/spark/livySessions`) contain no `{sparkJobDefinitionId}` segment; only `workspaceId` appears in the path. The cited Microsoft documentation page below, whose interface matches this record's path exactly, confirms the operation takes only `workspaceId`, describes a workspace-role permission rather than a spark-job-definition-scoped one, and lists a plain `UnknownError` rather than the spec's spark-job-definition-specific error codes. The spec's `sparkJobDefinitionId`/spark-job-definition permission and error text is treated as carried-over boilerplate not reflected in this operation's actual interface.

## Documentation sources

### `tools/sources/authoring/spark/actions/workspace-livy-sessions.json` (spec record)

Permissions: the caller must have viewer or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/spark/livySessions"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/spark/livySessions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/livy-sessions/list-livy-sessions

Returns a list of livy sessions from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/livySessions`, with optional `continuationToken` query parameter.
URI Parameters: `workspaceId` (path, required, uuid); `continuationToken` (query, optional).
Response schema `LivySessions`: a paginated list with `continuationToken`, `continuationUri`, and `value` (array of `LivySession`).
Sample response's `value` array mixes `LivySession` entries of different `itemType` values (the `LivySessionItemType` enumeration allows `Lakehouse`, `SparkJobDefinition`, `Notebook`) — confirming the listing spans all Spark-capable item types in the workspace, not just spark job definitions.
`LivySessionItemType` enumeration values: `Lakehouse`, `SparkJobDefinition`, `Notebook`.
429 response returns a `Retry-After` header.
Common error: `UnknownError` — an error occurred.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a Spark job that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

## Upstream change

The spec copy was brought to `spark/swagger.json` paths["/workspaces/{workspaceId}/spark/livySessions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
