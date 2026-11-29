---
plane: Fabric
spotultra_id: "602"
operation_id: WorkspaceSettings_GetSparkSettings
capability: spark/spark-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 602 — WorkspaceSettings_GetSparkSettings

## Spec source

`tools/sources/authoring/spark/actions/spark-settings.json` — the operation located by `"x-spotultra-spotultra-id": "602"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-settings.json` (spec record)

Get workspace spark settings. (`paths["/v1/workspaces/{workspaceId}/spark/settings"]["get"].summary`)
Permissions: the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/spark/settings"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/spark/settings"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/workspace-settings/get-spark-settings

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/settings`.
Response is a `WorkspaceSparkSettings` object with `automaticLog` (`enabled`), `highConcurrency` (`notebookInteractiveRunEnabled`, `notebookPipelineRunEnabled`), `pool` (`customizeComputeEnabled`, `defaultPool`, `starterPool` with `maxNodeCount`/`maxExecutors`), `environment` (`name`, `runtimeVersion`), and `job` (`conservativeJobAdmissionEnabled`, `sessionTimeoutInMinutes`, maximum 20160 minutes / 14 days).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `UnknownError` — an error occurred.

## Upstream change

The spec copy was brought to `spark/swagger.json` paths["/workspaces/{workspaceId}/spark/settings"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+pool.defaultPool.maxClustersToHydrateLimit]`
