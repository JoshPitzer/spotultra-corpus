---
plane: OneLake
spotultra_id: "25"
operation_id: Blob_SetImmutabilityPolicy
capability: onelake/storage-blob/set-blob-immutability-policy
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 25 — Blob_SetImmutabilityPolicy

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Set the immutability policy on the specified blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- onelake-diagnostics-overview.html separately documents a Fabric-plane, workspace-level immutability control -- `OneLakeSettings_ModifyImmutabilityPolicy` (`POST /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy`, present in the local corpus at `tools/sources/authoring/onelake/actions/settings.json`, plane Fabric, host api.fabric.microsoft.com) -- described as configuring 'a retention period specifically for diagnostic logs within a workspace.' This is a distinct, narrower, workspace-wide default-policy control, not this per-blob wire operation; the two are not the same operation and this finding does not merge them (see 'aliases/non-substitutes considered' below).
