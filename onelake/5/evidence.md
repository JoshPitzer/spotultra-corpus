---
plane: OneLake
spotultra_id: "5"
operation_id: Blob_GetTags
capability: onelake/storage-blob/get-blob-tags
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 5 — Blob_GetTags

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-get-db12cc36bf6a.json` — the operation located by `"x-spotultra-spotultra-id": "5"` on the OneLake plane.

## Retirement

OneLake does not serve Blob_GetTags, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed GET request (/<ws>/<item>/Files/_audit/a.txt?comp=tags, x-ms-version 2026-06-06), OneLake answered 404 UnsupportedOperation on api.onelake, 404 UnsupportedOperation on onelake.blob, 404 UnsupportedOperation on onelake.dfs. 404 UnsupportedOperation on api, blob and dfs hosts. Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (Blob_GetTags): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?comp=tags"].get` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
