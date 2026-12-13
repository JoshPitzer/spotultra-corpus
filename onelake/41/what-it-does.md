---
plane: OneLake
spotultra_id: "41"
operation_id: Blob_SetTier
capability: onelake/storage-blob/set-blob-tier
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 41 — Blob_SetTier

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Sets the tier of the specified blob. On OneLake the tier can be `Hot`, `Cool` or `Cold` and takes effect at once; `Archive` is rejected.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- OneLake accepts `Hot`, `Cool` and `Cold`. It applies the tier at once and answers `200`; reading the file afterwards with onelake/44 reports the new tier in `x-ms-access-tier`, with the time of the change.
- `Archive` is rejected with `400` `BlobAccessTierNotSupported`. There is therefore no archived file, no pending tier change and no rehydration on OneLake, and the contract carries no `202` answer and no `x-ms-rehydrate-priority`.
- OneLake's API parity page lists `x-ms-access-tier` under "Set access tier" as a header OneLake ignores, and says Fabric manages access tiers. The live calls show that on this operation OneLake applies the header: the tier changed, and the answer did not name the header in `x-ms-rejected-headers`. The page may still describe other operations that carry the header, such as uploads and copies.
- Whether the tier changes OneLake's storage cost or performance is not documented and was not measured.
- It was tested on a file; setting a tier on a folder was not tested.
