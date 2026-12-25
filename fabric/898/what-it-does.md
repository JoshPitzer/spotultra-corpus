---
plane: Fabric
spotultra_id: "898"
operation_id: Items_CreatePlaybook
capability: playbooks/playbook/create-playbook
method: POST
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 898 — Items_CreatePlaybook

## Operation

POST `/v1/workspaces/{workspaceId}/playbooks` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a Playbook item in a workspace. With a definition, the complete section hierarchy in it is created; with an empty `sections` list the Playbook is empty. The spec copy also allows a create without a definition, but in tests it was refused with 409 `MiqPlaybookCreationDisabled`. A Playbook is a Fabric item that holds a hierarchy of sections, each with its own contexts and its own User and Curator role assignments; the context it holds is what Microsoft IQ draws on (fabric/891, fabric/892).

## What it returns or changes

The body needs `displayName` and may carry `description` (up to 256 characters), `folderId` (the workspace root when omitted or null), `definition` and `sensitivityLabelSettings` (`labelId`, and `sensitivityLabelApplyStrategy`: `ApplyOrFail`, the default, or `Ignore`). A definition has `format` `PlaybookV1` and `parts`: exactly one `definition.json` part and optionally a `.platform` part, each with payload type `InlineBase64`. The call can be long-running: it returns 201 with the created item (the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`) or 202 while provisioning is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to follow with fabric/91 and fabric/92. Errors include `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload` and `WorkspaceItemsLimitExceeded`.

## Who can call it and at what scope

The change is scoped to one workspace. The caller must have a contributor workspace role. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. The workspace must be on a supported Fabric capacity. The definition parts of one request together must not exceed 128 MB. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
