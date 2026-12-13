---
plane: OneLake
spotultra_id: "7"
operation_id: OneLakeStorage_HeadContainerAcl
capability: onelake/storage-blob/get-container-acl-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 7 — OneLakeStorage_HeadContainerAcl

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-head-46bceca16b26.json` — the operation located by `"x-spotultra-spotultra-id": "7"` on the OneLake plane.

## Retirement

OneLake does not serve OneLakeStorage_HeadContainerAcl, although Azure Storage publishes it. Called live on 2026-12-12 in a scratch Fabric workspace with a correctly formed HEAD request (/<ws>?restype=container&comp=acl, x-ms-version 2026-06-06), OneLake answered 400 BadRequest on api.onelake, 400 BadRequest on onelake.blob, 404 UnsupportedOperation on api.onelake. 400 BadRequest at workspace level ('Either WorkspaceId or ArtifactId are missing in the request') on api/blob/dfs; addressed at item level it is 404 UnsupportedOperation. Microsoft's OneLake API parity page says OneLake supports the Azure Storage APIs but not every behaviour; this operation is one it rejects.

- Removed on: not stated by the recorded evidence
- Last published at: still published by Azure Storage (the Storage operation the corpus derived it from, Container_GetAccessPolicy): `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` `x-ms-paths["?restype=container&comp=acl"].get` in Azure/azure-rest-api-specs at commit `99aa1b09` (2026-12-11), https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json. Microsoft has not withdrawn it; OneLake does not serve it.
- Replaced by: nothing. OneLake offers no operation that does this; the behaviour is not available on OneLake.
