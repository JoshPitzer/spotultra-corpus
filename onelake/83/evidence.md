---
plane: OneLake
spotultra_id: "83"
operation_id: Service_ListContainers
capability: onelake/storage-blob/service-list-containers
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 83 — Service_ListContainers

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-get-92000fb8cb7b.json` — the operation located by `"x-spotultra-spotultra-id": "83"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/Azure/azure-rest-api-specs.git
- Commit: `99aa1b09f5ef59e56dedd40d56a1c76c756afcb5`, committed 2026-12-11
- Location: `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=list"].get
- https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/onelake-access-api.md — Maps the Azure Storage names to OneLake: the account is always `onelake` and the container is the workspace, named by its name or its id. Establishes Microsoft Entra bearer-token authentication with the Storage audience, the regional endpoints that keep traffic in a workspace's region, and that `api.onelake.fabric.microsoft.com` behaves like the DFS and Blob OneLake hosts.
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/onelake-api-parity.md — States that workspaces are created and managed through Fabric, and that OneLake allows only HEAD calls at the workspace and account level. This GET at account level was served live (below), so the page does not describe it.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`:

- `GET /?comp=list&maxresults=5` answered `200` on `api.onelake.fabric.microsoft.com`, and the same on `onelake.blob.fabric.microsoft.com`. The `ServiceEndpoint` attribute was the `api.onelake` URL on both hosts.
- Each `Container` had the workspace display name as `Name`, `Properties` holding only `Last-Modified`, and `Metadata` holding `RegionalServiceEndpoint` (a regional `api.onelake` host), `WorkspaceObjectId` and `WorkspacePortalUrl`, although the request had no `include`.
- The page held five workspaces and a `NextMarker`, since the caller could open more.
- The spec lists `Etag` among the required members of a container's properties (`definitions.ContainerProperties.required`); OneLake did not return it.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.

## HTTP transport

The EnumerationResults response uses Container elements within Containers. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/list-containers2).
