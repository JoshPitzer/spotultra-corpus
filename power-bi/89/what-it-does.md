---
plane: PowerBI
spotultra_id: "89"
operation_id: DataflowStorageAccounts_GetDataflowStorageAccounts
capability: dataflows/dataflow-storage-accounts/list
method: GET
path: /v1.0/myorg/dataflowStorageAccounts
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 89 — DataflowStorageAccounts_GetDataflowStorageAccounts

## Operation

GET `/v1.0/myorg/dataflowStorageAccounts` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the dataflow storage accounts (Azure Data Lake Storage accounts configured for dataflow storage) that the calling user has access to. It takes no parameters and returns every account visible to the caller in a single response — it is a list operation, not a lookup of one specific account by ID. Each entry identifies a storage account by ID and name and states whether it currently accepts workspace assignments.

## What it returns or changes

On success, it returns a `DataflowStorageAccounts` object with a `value` array of `DataflowStorageAccount` entries. Each entry has an `id` (the storage account's ID), a `name` (the storage account's name), and `isEnabled` (whether workspaces can currently be assigned to this storage account). This is a read: nothing changes as a result of calling it, and there are no optional parameters to alter what is returned.

## Who can call it and at what scope

Results are scoped to what the calling user has access to — the documentation states it "returns a list of dataflow storage accounts that the user has access to," so the result set reflects the caller's own visibility rather than every storage account in the tenant unconditionally. It requires the `StorageAccount.Read.All` or `StorageAccount.ReadWrite.All` delegated scope. The documentation does not state which identities (user, service principal, managed identity) are supported for this specific call.

## Limitations

None stated.
