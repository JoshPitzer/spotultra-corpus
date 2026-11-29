---
plane: OneLake
spotultra_id: "12"
operation_id: Service_GetUserDelegationKey
capability: onelake/storage-blob/get-user-delegation-key
method: POST
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 12 — Service_GetUserDelegationKey

## Operation

POST `/` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Retrieves a user delegation key for the Blob service.  This is only a valid operation when using bearer token authentication.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- SAS built from this key is a user-delegation SAS only; OneLake does not support account SAS or Shared Key.
- A OneLake SAS 'can grant access to files and folders within data items only,' not management operations such as creating/deleting workspaces or items.
- sp=o (Ownership) and sp=p (Permissions) SAS permission letters are explicitly unsupported in OneLake.
- Calling this operation from a Fabric workload (e.g. a Python notebook) requires the regional OneLake endpoint; the general endpoint is documented as returning 200 Healthy instead of the delegation key in that context (preserved as stated, not independently verified).
- Token audience: Storage only; Shared Key auth is unavailable.
