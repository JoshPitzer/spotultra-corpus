---
plane: Fabric
spotultra_id: "886"
operation_id: Items_UpdatePlaybook
capability: playbooks/playbook/update-playbook
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 886 — Items_UpdatePlaybook

## Operation

PATCH `/v1/workspaces/{workspaceId}/playbooks/{playbookId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the display name and description of a Playbook item. Fields left out of the request are unchanged. The Playbook's display name is the first segment of every section and content-group path, so a rename changes the paths used by the section operations.

## What it returns or changes

The body may carry `displayName` and `description` (up to 256 characters). Returns 200 with the updated item (the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`). Errors include `ItemNotFound`, `InvalidRequest` and `InvalidSectionPath`, returned when the new name would make an existing section path, content-group path or stored descendant exceed the storage path limits.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have read and write permissions for the Playbook. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Item properties only; the section hierarchy is changed with fabric/901. A long new name can be rejected because of path length. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
