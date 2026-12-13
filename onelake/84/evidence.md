---
plane: OneLake
spotultra_id: "84"
operation_id: Service_ListFileSystems
capability: onelake/storage-dfs/service-list-filesystems
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---

# OneLake 84 — Service_ListFileSystems

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-get-36647a602edb.json` — the operation located by `"x-spotultra-spotultra-id": "84"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/Azure/azure-rest-api-specs.git
- Commit: `99aa1b09f5ef59e56dedd40d56a1c76c756afcb5`, committed 2026-12-11
- Location: `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].get
- https://github.com/Azure/azure-rest-api-specs/blob/99aa1b09f5ef59e56dedd40d56a1c76c756afcb5/specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/onelake-access-api.md — Maps the Azure Storage names to OneLake: the account is always `onelake`, the container is the workspace, and the ABFS driver puts the workspace where Azure Storage puts the filesystem. Establishes Microsoft Entra bearer-token authentication with the Storage audience and that `api.onelake.fabric.microsoft.com` behaves like the DFS and Blob OneLake hosts.
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/onelake-api-parity.md — States that workspaces are created and managed through Fabric, and that OneLake allows only HEAD calls at the workspace and account level. This GET at account level was served live (below), so the page does not describe it.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`:

- `GET /?resource=account&maxResults=5` answered `200` with `application/json` on `api.onelake.fabric.microsoft.com`, and the same on `onelake.dfs.fabric.microsoft.com`.
- The body held a `fileSystems` array of five entries, each with only `name` (the workspace display name) and `lastModified`. The spec's array name is `filesystems` (`definitions.FileSystemList`) and its entries also carry `eTag` (`definitions.FileSystemItem`).
- The audit did not record the response headers, so whether OneLake returns `x-ms-continuation` when more workspaces remain was not observed.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
