---
plane: Fabric
spotultra_id: "901"
operation_id: Items_UpdatePlaybookDefinition
capability: playbooks/playbook/update-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 901 — Items_UpdatePlaybookDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces a Playbook's section hierarchy with the complete desired hierarchy in the supplied definition. Sections left out of the definition are removed, together with the content under them.

## What it returns or changes

The body carries `definition`, with `format` `PlaybookV1` and `parts`: exactly one `PlaybookV1.json` part and optionally a `.platform` part, each with payload type `InlineBase64`. When `updateMetadata` is true and a `.platform` part is included, the item's standard metadata is also updated from it; this does not affect the section hierarchy. Returns 200 with no body, or 202 while the update is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to follow with fabric/91. Errors include `OperationNotSupportedForItem` and `CorruptedPayload`.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have read and write permissions for the Playbook. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. The definition must hold the whole hierarchy: anything it omits is removed. The definition parts of one request together must not exceed 128 MB. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
