---
plane: OneLake
spotultra_id: "1"
operation_id: Blob_DeleteImmutabilityPolicy
capability: onelake/storage-blob/delete-blob-immutability-policy
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 1 — Blob_DeleteImmutabilityPolicy

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-delete-a94a91312e7b.json` — the operation located by `"x-spotultra-spotultra-id": "1"` on the OneLake plane.

## Retirement

OneLake does not serve Blob_DeleteImmutabilityPolicy, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed DELETE request (/<ws>/<item>/Files/_audit/immut.txt?comp=immutabilityPolicies, x-ms-version 2026-06-06), OneLake answered 404 UnsupportedOperation on api.onelake, 404 UnsupportedOperation on onelake.blob. 404 UnsupportedOperation on api and blob (no policy can be set, and the error is UnsupportedOperation rather than a missing-policy error). Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (Blob_DeleteImmutabilityPolicy): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?comp=immutabilityPolicies&_overload=deleteImmutabilityPolicy"].delete` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
