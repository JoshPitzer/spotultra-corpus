---
plane: Fabric
spotultra_id: "606"
operation_id: Items_DeleteSparkJobDefinition
capability: spark/spark-job-definition/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 606 — Items_DeleteSparkJobDefinition

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "606"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Deletes the specified spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the spark job definition. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["delete"].description`)
Required Delegated Scopes: SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/delete-spark-job-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}`, with an optional `hardDelete` query parameter.
`hardDelete`: when `true`, the item is permanently deleted and cannot be recovered; when `false` or not specified, the item is soft-deleted if the item type supports it.
200 response indicates the request completed successfully, with no response body.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a Spark job definition deleted without `hardDelete` was listed by Fabric 725 with the time its retention ends. Fabric 729 recovered it with the same ID, name and content. One deleted with `hardDelete` true was not listed.
