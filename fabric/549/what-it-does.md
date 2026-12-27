---
plane: Fabric
spotultra_id: "549"
operation_id: Items_CreateOrgApp
capability: apps/org-apps/create
method: POST
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 549 — Items_CreateOrgApp

## Operation

POST `/v1/workspaces/{workspaceId}/orgApps` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new OrgApp item inside the specified workspace. An OrgApp is a Fabric item used to package and distribute an application definition. It shows nothing until an OrgAppAudience (fabric/542) refers to its elements. The caller supplies at minimum a display name; optionally, the caller can also supply a description, a target folder within the workspace, a public definition (the packaged content itself, as a set of definition parts), and sensitivity label settings to apply to the new item at creation time.

Because provisioning an OrgApp can take time, this operation is a long-running operation: creation may complete immediately, or it may return an in-progress response that the caller tracks to completion.

## What it returns or changes

This is a write: it adds a new OrgApp item to the workspace's content. If creation completes synchronously, the response is 201 Created with the new `OrgApp` object, including its assigned `id`, `displayName`, `description`, `type`, and `workspaceId`. If provisioning is still in progress, the response is 202 Accepted along with a `Location` header (the operation status URL), an `x-ms-operation-id`, and a `Retry-After` header indicating how long to wait before checking status.

Notable optional inputs: `folderId` places the new OrgApp in a specific folder rather than the workspace root; `definition` supplies the OrgApp's packaged content at creation time instead of leaving it empty; `sensitivityLabelSettings` applies a sensitivity label to the item as part of creation.

## Who can call it and at what scope

The effect is scoped to the workspace named in the request: it creates the item there, not tenant-wide. The caller must hold a *contributor* role on that workspace and the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported. The caller must also hold a Microsoft Fabric license appropriate for creating the item.

## Limitations

Creating an OrgApp requires the appropriate Microsoft Fabric license. If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header. Creation can fail with InvalidItemType, ItemDisplayNameAlreadyInUse (the display name is already taken in the workspace), CorruptedPayload (an invalid definition payload), or WorkspaceItemsLimitExceeded (the workspace has reached its item limit).
