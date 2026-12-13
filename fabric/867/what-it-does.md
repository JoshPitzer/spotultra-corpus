---
plane: Fabric
spotultra_id: "867"
operation_id: Items_GetPlaybook
capability: playbooks/playbook/get-playbook
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 867 — Items_GetPlaybook

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the item properties of one Playbook. A Playbook is a Fabric item that holds a hierarchy of sections, each with its own contexts and its own User and Curator role assignments; the context it holds is what Microsoft IQ draws on (fabric/891, fabric/892).

## What it returns or changes

Returns 200 with the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`; `type` is `Playbook`. `ItemNotFound` is returned when the Playbook does not exist.

## Who can call it and at what scope

The read is scoped to one item in one workspace. The caller must have read permissions for the Playbook. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only item properties are returned: the section hierarchy comes from fabric/899 (or one section at a time from fabric/924), section role assignments from fabric/868, and the caller's own preference from fabric/874. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
