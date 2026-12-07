---
plane: Fabric
spotultra_id: "263"
operation_id: Staging_List_Libraries_(beta)
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 263 — Staging_List_Libraries_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the libraries currently staged into a Fabric environment, in the beta response shape. Given a workspace and an environment, it groups the staged custom library files by format — separate lists for .jar, .py, .whl (wheel), and .tar.gz (R) files — and separately returns the environment's external libraries as a raw `environmentYml` string, rather than the flat, per-item list the release version returns. Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/262 (`Staging_ListLibraries`) instead.

Calling it requires the `beta` query parameter to be set to `true` (the older `preview` parameter name is still accepted and behaves identically). It is explicitly a Beta release, provided for evaluation and development purposes only and not recommended for production use, and is scheduled for deprecation on March 31, 2027 in favor of the stable, non-beta version, which introduces a different response format, enhanced library properties, updated field names/data types, and improved error handling.

## What it returns or changes

The response is a `LibrariesPreview` object with two parts: `customLibraries`, an object grouping staged custom files into `jarFiles`, `pyFiles`, `wheelFiles`, and `rTarFiles` string arrays; and `environmentYml`, a raw string containing the environment's external library dependencies in environment.yml-style text (e.g. `fuzzywuzzy==0.0.1`).

## Who can call it and at what scope

Results are scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs read permission for the environment item, with required delegated scopes of Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a Beta release, provided for evaluation and development purposes only and not recommended for production use; it is scheduled for deprecation on March 31, 2027, when the `beta` default flips to `false`. This API supports pagination, though (unlike its release-version sibling) the documented interface does not list a `continuationToken` query parameter. The common error `EnvironmentLibrariesNotFound` is returned when the environment has no staging libraries. A 429 response includes a `Retry-After` header.

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/262 (`Staging_ListLibraries`) instead.
