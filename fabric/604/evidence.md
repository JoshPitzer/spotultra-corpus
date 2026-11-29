---
plane: Fabric
spotultra_id: "604"
operation_id: Items_ListSparkJobDefinitions
capability: spark/spark-job-definition/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 604 — Items_ListSparkJobDefinitions

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "604"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Returns a list of spark job definitions from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/list-spark-job-definitions

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`recursive`: lists items in a folder and its nested folders, or just a folder only; the default value is true.
`rootFolderId`: filters items to a specific root folder; if not provided, the workspace is used as the root folder.
Response `SparkJobDefinitions` object contains a `value` array of `SparkJobDefinition` items plus `continuationToken` and `continuationUri` for further pages.
Each `SparkJobDefinition` includes `id`, `displayName`, `description`, `type`, `workspaceId`, `properties.oneLakeRootPath`, and optional `sensitivityLabel`, `tags`, `defaultIdentity`, `folderId`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
