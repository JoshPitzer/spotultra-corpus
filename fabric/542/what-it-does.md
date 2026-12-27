---
plane: Fabric
spotultra_id: "542"
operation_id: Items_CreateOrgAppAudience
capability: apps/org-app-audiences/create
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 542 — Items_CreateOrgAppAudience

## Operation

POST `/v1/workspaces/{workspaceId}/orgAppAudiences` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new OrgAppAudience in a Fabric workspace. The Spotultra contract requires a display name and `definition.parts`. Supply a `definition.json` part with the existing parent Org App's `parentAppId`, the audience's `elementReferences`, and `settings`, which may be `{}`. Fabric accepts an audience without `settings`, but the whole app then no longer opens. Microsoft's create reference lists the definition as optional, but the service requires the parent app identifier from the definition.

## What it returns or changes

A successful immediate creation returns `201 Created` with the new `OrgAppAudience` object, including its generated `id`, `displayName`, `description`, `type`, and `workspaceId`. If provisioning takes longer, the service instead returns `202 Accepted` along with a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value so the caller can poll for the finished result. Optional inputs include `description`, `folderId` for placement within the workspace, and `sensitivityLabelSettings` for applying a label on creation.

## Who can call it and at what scope

The effect is scoped to the single workspace in the request, not tenant-wide: the caller must hold a *contributor* role on that workspace, and the item is created only there. The required delegated scope is `Item.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities. The caller must also hold a Microsoft Fabric license appropriate for creating items.

## Limitations

Creating an OrgAppAudience requires an appropriate Microsoft Fabric license. The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header. A workspace has a limit on the number of items it can hold, and display names must be unique within their scope — attempts that violate either return an error rather than creating the item.
