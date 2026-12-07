---
plane: Fabric
spotultra_id: "251"
operation_id: Published_List_Libraries_(beta)
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 251 — Published_List_Libraries_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the libraries currently published to a specific Fabric environment item, using the beta (pre-release) response contract. Like the stable release version, it is scoped to one environment identified by `workspaceId` and `environmentId` and reflects the environment's published state, not what is staged. Callers reach this beta contract by setting the `beta` query parameter to `true`. Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/250 (`Published_ListLibraries`) instead.

This beta API is explicitly provided "for evaluation and development purposes only" and "is not recommended for production use." It is scheduled for deprecation on March 31, 2027, at which point it is replaced by the stable release version with a different, incompatible response schema. The `beta` query parameter currently defaults to `true`, but that default will flip to `false` on the deprecation date, so callers relying on this beta shape must specify `beta=true` explicitly to keep receiving it while it remains available.

The operation supports pagination, allowing an environment with a large library set to be retrieved a page at a time.

## What it returns or changes

The response is a `LibrariesPreview` object, structured differently from the stable version's flat `libraries` array. It groups custom libraries under `customLibraries` by file type — `wheelFiles`, `pyFiles`, `jarFiles`, and `rTarFiles` — and includes a separate `environmentYml` string field for feed libraries. This is a read operation: it does not change any tenant, workspace, or environment state. If the environment has no published libraries, the documented error code `EnvironmentLibrariesNotFound` is returned.

## Who can call it and at what scope

The result is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs read permission for the environment item. The required delegated scopes are Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a beta API "provided for evaluation and development purposes only" and "not recommended for production use." It is due to be deprecated on March 31, 2027 and replaced by a stable version with a different response format, enhanced library properties, renamed fields, and different error handling — described as introducing breaking, non-backward-compatible changes. The API supports pagination. A 429 response includes a `Retry-After` header indicating how long to wait before retrying.

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/250 (`Published_ListLibraries`) instead.
