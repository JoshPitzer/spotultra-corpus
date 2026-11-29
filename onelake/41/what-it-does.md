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

Sets the tier of the specified blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- **Central restriction:** this operation's ONLY required, identity-bearing header is `x-ms-access-tier` (required=true; enum of tier names). onelake-api-parity.html explicitly lists this exact header as ignored ('Set access tier / Request headers: x-ms-access-tier (Header ignored)') -- 'Fabric manages other options such as access tiers.' Per this survey's own rule (SUBAGENT EXECUTION 2e / OPERATION IDENTITY AND NORMALIZATION: ignored headers do not make the underlying operation unsupported), the call itself remains callable (the request succeeds; per Azure Storage's normal contract this would return 200/202) but its entire stated purpose -- changing the access tier -- has no effect on OneLake, since Fabric manages tiers, not the caller. Classified supported_with_onelake_restrictions rather than unsupported_on_onelake because the parity page nowhere states the request is REJECTED (unlike action=setAccessControl); it explicitly places x-ms-access-tier in the 'ignored, request still succeeds' category, not the 'rejected' category.
