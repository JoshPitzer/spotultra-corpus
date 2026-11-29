---
plane: PowerBI
spotultra_id: "138"
operation_id: Groups_AssignToDataflowStorage
capability: workspaces-folders/dataflow-storage-assignment/assign-dataflow-storage
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToDataflowStorage
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 138 — Groups_AssignToDataflowStorage

## Commonly confused with

This operation has no sibling operations in the corpus. Its distinguishing character is worth stating plainly for search purposes: it links (or, with an empty GUID, unlinks) a single, already-identified workspace to a Power BI dataflow storage account through one combined request body field, `dataflowStorageId` — there is no separate unassign endpoint, and no other operation in the corpus reads or changes a workspace's dataflow storage account link. It does not assign a workspace to a Fabric domain, does not create or remove a workspace identity, and does not touch capacity assignment; it acts only on the dataflow-storage-account relationship of the workspace named in the path.
