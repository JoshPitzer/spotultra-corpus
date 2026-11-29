---
plane: Fabric
spotultra_id: "250"
operation_id: Published_ListLibraries
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 250 — Published_ListLibraries

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the libraries that are currently published to a specific Fabric environment item — the set of custom and external libraries (`.py`, `.whl`, `.jar`, `.tar.gz`, and external feed libraries) that are live in the environment's published state, not whatever is staged and not yet published. It is scoped to one environment identified by `workspaceId` and `environmentId`.

Callers must call it with the `beta` query parameter set to `false` to reach this stable, release version of the operation (the older `preview` query parameter is still accepted and behaves the same way). The operation supports pagination, so an environment with a large number of published libraries can be retrieved a page at a time using a returned continuation token.

## What it returns or changes

The response is a `Libraries` object containing a `libraries` array. Each entry is a `Library`, discriminated by `libraryType` and carrying the library's `name`. When more results remain, pagination fields (`continuationToken`, `continuationUri`) are included for retrieving the next page. This is a read operation: it does not change any tenant, workspace, or environment state. If the environment has no published libraries, the documented error code `EnvironmentLibrariesNotFound` is returned.

## Who can call it and at what scope

The result is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs read permission for the environment item. The required delegated scopes are Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports pagination via a continuation token. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. This is the release version of a capability whose beta counterpart is due to be deprecated on March 31, 2027; this stable version itself carries no deprecation notice. No other rate limits, plan restrictions, or preview flags are stated.
