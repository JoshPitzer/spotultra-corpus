---
plane: Fabric
spotultra_id: "608"
operation_id: Items_UpdateSparkJobDefinition
capability: spark/spark-job-definition/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 608 — Items_UpdateSparkJobDefinition

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "608"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Updates the properties of the specified spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["patch"].description`)
Required Delegated Scopes: SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/update-spark-job-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}`.
Request body (`UpdateSparkJobDefinitionRequest`): `displayName` (must follow item-type naming rules) and `description` (max 256 characters); both optional.
Response is the updated `SparkJobDefinition` object.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
