---
plane: OneLake
spotultra_id: "34"
operation_id: PageBlob_UploadPagesFromUrl
capability: onelake/storage-blob/put-page-from-url
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 34 — PageBlob_UploadPagesFromUrl

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-50c265265247.json` — the operation located by `"x-spotultra-spotultra-id": "34"` on the OneLake plane.

## Retirement

OneLake does not serve PageBlob_UploadPagesFromUrl, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed PUT request (/<ws>/<item>/Files/_audit/a.txt?comp=page, x-ms-version 2026-06-06), OneLake answered 404 UnsupportedOperation on api.onelake, 404 UnsupportedOperation on onelake.blob, 400 IncorrectEndpointError on onelake.dfs. 404 UnsupportedOperation on api and blob; dfs IncorrectEndpointError. Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (PageBlob_UploadPagesFromUrl): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?comp=page&_overload=uploadPagesFromUrl"].put` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
