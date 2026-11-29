---
plane: Fabric
spotultra_id: "607"
operation_id: Items_GetSparkJobDefinition
capability: spark/spark-job-definition/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 607 — Items_GetSparkJobDefinition

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "607"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Returns properties of the specified spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["get"].description`)
Required Delegated Scopes: SparkJobDefinition.Read.All or SparkJobDefinition.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/get-spark-job-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}`.
Response is a `SparkJobDefinition` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `properties.oneLakeRootPath`, and optional `sensitivityLabel`, `tags`, `defaultIdentity`, `folderId`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
