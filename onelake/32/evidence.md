---
plane: OneLake
spotultra_id: "32"
operation_id: Blob_SetLegalHold
capability: onelake/storage-blob/set-blob-legal-hold
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 32 — Blob_SetLegalHold

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-4c0bdbd265f8.json` — the operation located by `"x-spotultra-spotultra-id": "32"` on the OneLake plane.

## Retirement

OneLake does not serve Blob_SetLegalHold, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed PUT request (/<ws>/<item>/Files/_audit/immut.txt?comp=legalhold, x-ms-version 2026-06-06), OneLake answered 404 UnsupportedOperation on api.onelake, 404 UnsupportedOperation on onelake.blob. 404 UnsupportedOperation on api and blob; no legal hold on read back. Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (Blob_SetLegalHold): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?comp=legalhold"].put` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
