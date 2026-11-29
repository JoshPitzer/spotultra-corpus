---
plane: Fabric
spotultra_id: "191"
operation_id: Items_CreateDataBuildToolJob
capability: data-factory/data-build-tool-job/create
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 191 — Items_CreateDataBuildToolJob

## Operation

POST `/v1/workspaces/{workspaceId}/dataBuildToolJobs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new DataBuildToolJob item in a specified Fabric workspace. A DataBuildToolJob is a preview Fabric item type representing a dbt (data build tool) job used for CI/CD-style data transformation workflows.

At minimum the caller supplies a display name; a description, a target folder, and a full definition (the job's dbt content, delivered as base64-encoded parts) can also be supplied at creation time. When a definition is included, the new item is provisioned with that content already in place, rather than created empty and populated afterward.

Because provisioning a workspace item can take time, this is a long-running operation: the service may return the created item immediately, or accept the request and let the caller poll the operation status until provisioning finishes.

## What it returns or changes

This is a write operation: it creates a new DataBuildToolJob item in the target workspace, consuming one of the workspace's item slots. On immediate success (201) it returns the new DataBuildToolJob object, including its item ID, display name, description, type, and workspace ID. On 202, provisioning continues asynchronously; the response carries a `Location` header (the operation status URL), an `x-ms-operation-id`, and a `Retry-After` value for polling. The optional `folderId` places the new item in a specific folder instead of the workspace root; the optional `sensitivityLabelSettings` applies a sensitivity label at creation.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the path: the new item is created only in that workspace, not tenant-wide. The caller must hold a *contributor* workspace role for that workspace. The required delegated scope is Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The workspace must be on a supported Fabric capacity to create a DataBuildToolJob. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. Creation can fail with InvalidItemType, ItemDisplayNameAlreadyInUse, CorruptedPayload, or WorkspaceItemsLimitExceeded.
