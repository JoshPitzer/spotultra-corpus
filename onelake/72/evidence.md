---
plane: OneLake
spotultra_id: "72"
operation_id: FileSystem_ListPaths
capability: onelake/storage-dfs/filesystem-list-paths
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 72 — FileSystem_ListPaths

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-get-1510bfcbfb64.json` — the operation located by `"x-spotultra-spotultra-id": "72"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/Azure/azure-rest-api-specs.git
- Commit: `df78633c3e09ab1455f524ed5917268668bc60fb`, committed 2026-08-28
- Location: `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?resource=filesystem"].get
- https://github.com/Azure/azure-rest-api-specs/blob/df78633c3e09ab1455f524ed5917268668bc60fb/specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/onelake-api-parity.md — Gives this request as the example for listing the items in a workspace over ADLS, which is the applicability evidence for admitting it; the same page states that workspaces and items are managed through Fabric and that only HEAD calls are allowed at workspace level, which its own listing example contradicts.
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/onelake-access-api.md — Establishes Microsoft Entra bearer-token authentication with the Storage audience and that `api.onelake.fabric.microsoft.com` behaves like the DFS and Blob OneLake hosts.
- https://learn.microsoft.com/en-us/rest/api/storageservices/datalakestoragegen2/path/list — The Azure Data Lake Storage reference for this request. Its `Path` definition lists the members of one `paths` entry and names the entity tag `etag`.

## Response shape

`paths` holds one record for each file or folder (`definitions.PathItem`): `name`, `isDirectory`, `lastModified`, `eTag`, `contentLength`, `owner`, `group`, `permissions`, `creationTime`, `expiryTime`, `EncryptionScope` and `EncryptionContext`, none of them always present. The spec types `isDirectory` as a boolean and `contentLength` as an int64 integer; the contract also accepts each written as a string (`"true"` or `"false"`, and a base-10 integer). The spec names the entity tag `eTag` and the Path - List reference names it `etag`; the contract reads the member under either name.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`:

- `recursive=false` at the workspace root answered `200` and listed the workspace's items as directories named by item id.
- `recursive=true` at the workspace root, with no `directory`, answered `400` `BadRequest` ("Either WorkspaceId or ArtifactId are missing in the request").
- `recursive=true` with `directory` set to a folder in an item answered `200` and listed every path below it.
- `showonly=deleted` with `directory` set to a folder in an item answered `200` with the current paths, not deleted ones, so OneLake ignores it. `showonly` is not a member of this operation's contract.

The OneLake parity page's ADLS example lists a workspace with `recursive=false`, which matches what OneLake serves. The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
