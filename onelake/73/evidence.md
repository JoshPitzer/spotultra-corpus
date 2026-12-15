---
plane: OneLake
spotultra_id: "73"
operation_id: Container_ListBlobHierarchySegment
capability: onelake/storage-blob/container-list-blob-hierarchy-segment
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 73 — Container_ListBlobHierarchySegment

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-get-be744bea7298.json` — the operation located by `"x-spotultra-spotultra-id": "73"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/Azure/azure-rest-api-specs.git
- Commit: `df78633c3e09ab1455f524ed5917268668bc60fb`, committed 2026-08-28
- Location: `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=list&_overload=listBlobHierarchySegment"].get
- https://github.com/Azure/azure-rest-api-specs/blob/df78633c3e09ab1455f524ed5917268668bc60fb/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/onelake-api-parity.md — Gives this request, with a `/` delimiter, as the example for listing the items in a workspace over Blob, which is the applicability evidence for admitting it; the same page states that workspaces and items are managed through Fabric and that only HEAD calls are allowed at workspace level, which its own listing example contradicts.
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/onelake-access-api.md — Establishes Microsoft Entra bearer-token authentication with the Storage audience and that `api.onelake.fabric.microsoft.com` behaves like the DFS and Blob OneLake hosts.

## Response shape

The XML root is `EnumerationResults`; `ServiceEndpoint` and `ContainerName` are attributes of it (`definitions.ListBlobsHierarchicalResponse`, `xml.attribute`). `Blobs` holds `Blob` and `BlobPrefix` elements, each repeated directly (`definitions.BlobHierarchyList`, `xml.wrapped: false`). A blob's `Name` element carries the name as its text and `Encoded` as an attribute (`definitions.BlobName`); `Tags.TagSet` wraps `Tag` elements.

The spec lists `Deleted` and `Snapshot` among the required members of a blob (`definitions.BlobItem.required`), and makes deleted blobs and snapshots "additional, optional information" that a request asks for with `include` (`parameters[include].description`, values `deleted` and `snapshots`). The contract therefore declares both as not always present: an entry of a listing that did not ask for them carries neither element.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`:

- With `delimiter=/` and no `prefix`, the listing answered `200` at the workspace root and returned the workspace's items as `BlobPrefix` entries named by item id, with `ArtifactId` and `ArtifactPortalUrl` in their metadata.
- With `delimiter=/` and `prefix` set to a folder in an item, it answered `200` and listed that folder's files and subfolders.
- The same request without `delimiter` and without `prefix` answered `400` `BadRequest` ("Either WorkspaceId or ArtifactId are missing in the request"). Without a delimiter it is a different operation, Container_ListBlobs, which the corpus admits as onelake/85 with `prefix` required; this operation's contract therefore requires `delimiter`.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.

## HTTP transport

The EnumerationResults response uses Tag elements within TagSet and places each blob or prefix name in the text of Name. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/list-blobs).
