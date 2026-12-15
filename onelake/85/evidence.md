---
plane: OneLake
spotultra_id: "85"
operation_id: Container_ListBlobs
capability: onelake/storage-blob/container-list-blobs
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 85 — Container_ListBlobs

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-get-713ceded3abb.json` — the operation located by `"x-spotultra-spotultra-id": "85"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/Azure/azure-rest-api-specs.git
- Commit: `99aa1b09f5ef59e56dedd40d56a1c76c756afcb5`, committed 2026-12-11
- Location: `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=list"].get
- https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/onelake-api-parity.md — Gives the Blob request with a `/` delimiter (onelake/73) as its example for listing a workspace's items, and states that workspaces and items are managed through Fabric. It does not describe the flat listing without a delimiter.
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/onelake-access-api.md — Establishes Microsoft Entra bearer-token authentication with the Storage audience, that workspaces and items can be addressed by their ids, and that `api.onelake.fabric.microsoft.com` behaves like the DFS and Blob OneLake hosts.

### `tools/sources/authoring/onelake/actions/storage-blob-get-713ceded3abb.json` (spec record)

The spec copy makes `prefix` required and records the OneLake rule: "OneLake requires it, and it must begin with an item identifier followed by a slash" (`paths["/{workspaceGUID}?restype=container&comp=list"]["get"].parameters[5].description`). This sentence was added to the spec copy from the live verification below; the upstream Azure Storage spec makes `prefix` optional.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`:

- `GET /{workspace}?restype=container&comp=list&maxresults=5`, with no `prefix` and no `delimiter`, answered `400` `BadRequest` with "Either WorkspaceId or ArtifactId are missing in the request", on `api.onelake.fabric.microsoft.com` and on `onelake.blob.fabric.microsoft.com`.
- With `prefix={itemId}/` it answered `200` and listed the item's system folders as entries of their own (`ResourceType` `directory`), with a `NextMarker` because more remained.
- With `prefix={itemId}/Files/_audit/` it answered `200` and listed the test files below that folder, at every depth, with `Etag`, `Content-Length`, `BlobType` and `AccessTier` in each entry's properties.
- The `ServiceEndpoint` attribute named an internal Azure Storage endpoint, not a OneLake host; `ContainerName` was the workspace as addressed in the path.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.

## HTTP transport

The EnumerationResults response uses Tag elements within TagSet and places the blob name in the text of Name. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/list-blobs).
