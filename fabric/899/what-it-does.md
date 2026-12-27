---
plane: Fabric
spotultra_id: "899"
operation_id: Items_GetPlaybookDefinition
capability: playbooks/playbook/get-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 899 — Items_GetPlaybookDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the public definition of a Playbook: its complete current section hierarchy, in the `definition.json` definition part, for export, review or reuse.

## What it returns or changes

Returns 200 with `definition`, holding `format` and `parts` (each with `path`, `payload` and `payloadType`). The optional `format` query parameter accepts only `PlaybookV1`, which is also the default. The call can be long-running and may return 202 while the definition is being retrieved, with `Location`, `x-ms-operation-id` and `Retry-After` headers; follow it with fabric/91 and take the definition from fabric/92. `OperationNotSupportedForItem` is a documented error.

## Who can call it and at what scope

The read is scoped to one item in one workspace. The caller must have read and write permissions for the Playbook (read alone is not enough). Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. To get the definition of a Playbook protected by an encrypted sensitivity label, the caller needs usage rights that allow removing the label. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
