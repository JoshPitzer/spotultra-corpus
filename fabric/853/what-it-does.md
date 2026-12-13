---
plane: Fabric
spotultra_id: "853"
operation_id: Items_DeletePlaybook
capability: playbooks/playbook/delete-playbook
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 853 — Items_DeletePlaybook

## Operation

DELETE `/v1/workspaces/{workspaceId}/playbooks/{playbookId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a Playbook item from a workspace. A Playbook is a Fabric item that holds a hierarchy of sections, each with its own contexts and its own User and Curator role assignments; the context it holds is what Microsoft IQ draws on (fabric/891, fabric/892).

## What it returns or changes

A successful call returns 200 with no body. The request takes only the workspace and Playbook IDs: the spec copy defines no hard-delete or soft-delete option and says nothing about recovering a deleted Playbook. `ItemNotFound` is returned when the Playbook does not exist.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have write permissions for the Playbook. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. The whole item is deleted; to remove only one section, use fabric/919, and to remove several, send a definition without them with fabric/901. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
