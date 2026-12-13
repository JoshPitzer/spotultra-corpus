---
plane: OneLake
spotultra_id: "38"
operation_id: AppendBlob_Seal
capability: onelake/storage-blob/seal-append-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 38 — AppendBlob_Seal

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-ab0c655bbc2c.json` — the operation located by `"x-spotultra-spotultra-id": "38"` on the OneLake plane.

## Retirement

OneLake does not serve AppendBlob_Seal, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed PUT request (/<ws>/<item>/Files/_audit/append.log?comp=seal, x-ms-version 2026-06-06), OneLake answered 400 InvalidQueryParameterValue on api.onelake, 400 InvalidQueryParameterValue on onelake.blob, 400 IncorrectEndpointError on onelake.dfs, 201 on api.onelake. 400 InvalidQueryParameterValue (QueryParameterName=comp) on api and blob hosts, also with x-ms-version 2019-12-12; dfs answers IncorrectEndpointError. Blob stays appendable (AppendBlock afterwards 201). Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (AppendBlob_Seal): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?comp=seal"].put` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
