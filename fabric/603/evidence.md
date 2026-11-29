---
plane: Fabric
spotultra_id: "603"
operation_id: WorkspaceSettings_UpdateSparkSettings
capability: spark/spark-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 603 — WorkspaceSettings_UpdateSparkSettings

## Spec source

`tools/sources/authoring/spark/actions/spark-settings.json` — the operation located by `"x-spotultra-spotultra-id": "603"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-settings.json` (spec record)

Update workspace spark settings. (`paths["/v1/workspaces/{workspaceId}/spark/settings"]["patch"].summary`)
Permissions: the caller must have *admin* workspace role. (`paths["/v1/workspaces/{workspaceId}/spark/settings"]["patch"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/spark/settings"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/workspace-settings/update-spark-settings

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/spark/settings`.
Request body (`UpdateWorkspaceSparkSettingsRequest`, all fields optional): `automaticLog` (`enabled`), `highConcurrency` (`notebookInteractiveRunEnabled`, `notebookPipelineRunEnabled`), `pool` (`customizeComputeEnabled`, `defaultPool` — can be set by pool ID, `starterPool` with `maxNodeCount`/`maxExecutors`), `environment` (`name`, `runtimeVersion`), and `job` (`conservativeJobAdmissionEnabled`, `sessionTimeoutInMinutes`, maximum 20160 minutes / 14 days).
Response (200) is the resulting `WorkspaceSparkSettings` object reflecting the applied changes.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `UnknownError` — an error occurred.

## Upstream change

The spec copy was brought to `spark/swagger.json` paths["/workspaces/{workspaceId}/spark/settings"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+pool.defaultPool.maxClustersToHydrateLimit]`
- `response.variants[200].members[+pool.defaultPool.maxClustersToHydrateLimit]`
