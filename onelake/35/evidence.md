---
plane: OneLake
spotultra_id: "35"
operation_id: PageBlob_ClearPages
capability: onelake/storage-blob/put-page-clear
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 35 — PageBlob_ClearPages

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-a93ad599a455.json` — the operation located by `"x-spotultra-spotultra-id": "35"` on the OneLake plane.

## Retirement

OneLake does not serve PageBlob_ClearPages, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed PUT request (/<ws>/<item>/Files/_audit/a.txt?comp=page, x-ms-version 2026-06-06), OneLake answered 404 UnsupportedOperation on api.onelake, 404 UnsupportedOperation on onelake.blob. 404 UnsupportedOperation. Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (PageBlob_ClearPages): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?comp=page&_overload=clearPages"].put` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
