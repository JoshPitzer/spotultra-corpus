---
plane: OneLake
spotultra_id: "10"
operation_id: OneLakeStorage_HeadAccountInformation
capability: onelake/storage-blob/get-account-information-head
method: HEAD
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 10 — OneLakeStorage_HeadAccountInformation

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-head-06d579ccd2d1.json` — the operation located by `"x-spotultra-spotultra-id": "10"` on the OneLake plane.

## Retirement

OneLake does not serve OneLakeStorage_HeadAccountInformation, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed HEAD request (/?restype=account&comp=properties, x-ms-version 2026-06-06), OneLake answered 405 on api.onelake, 405 on onelake.blob, 400 BadRequest on api.onelake, 404 UnsupportedOperation on api.onelake, 404 on api.onelake. 405 Method Not Allowed at / (Allow: GET, POST) on api, blob and dfs hosts, also with x-ms-version 2018-03-28; at /<ws> 400 BadRequest; at /<ws>/<item> and on a file 404 UnsupportedOperation; GET at / gives 404 with body 'null'. Contradicts the earlier note that HEAD account info works. Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (the Storage operation the corpus derived it from, Service_GetAccountInfo): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?restype=account&comp=properties"].get` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
