---
plane: Fabric
spotultra_id: "605"
operation_id: Items_CreateSparkJobDefinition
capability: spark/spark-job-definition/create
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 605 — Items_CreateSparkJobDefinition

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition.json` — the operation located by `"x-spotultra-spotultra-id": "605"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition.json` (spec record)

Creates a spark job definition in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["post"].description`)
Required Delegated Scopes: SparkJobDefinition.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["post"].description`)
Limitations: to create a spark job definition the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/items/create-spark-job-definition

To create a spark job definition with a public definition, refer to the SparkJobDefinitionV1 or SparkJobDefinitionV2 format articles.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sparkJobDefinitions`.
Request body (`CreateSparkJobDefinitionRequest`): `displayName` (required), `description` (max 256 characters), `folderId` (defaults to the workspace root if omitted), `definition` (a `SparkJobDefinitionPublicDefinition` of format `SparkJobDefinitionV1` or `SparkJobDefinitionV2` with a `parts` array), and `sensitivityLabelSettings`.
201 response returns the created `SparkJobDefinition`; 202 response indicates provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking via the long-running-operation result endpoint.
Common errors: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
