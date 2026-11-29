---
plane: Fabric
spotultra_id: "262"
operation_id: Staging_ListLibraries
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 262 — Staging_ListLibraries

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of libraries currently staged into a Fabric environment — the workspace-scoped Spark compute item that has not yet had those libraries published. Given a workspace and an environment, it enumerates both the custom libraries someone has uploaded (in .py, .whl, .jar, or .tar.gz format) and the external libraries recorded for the environment (with their versions), in a single list.

This is the release (stable) version of the listing call. Calling it requires the query parameter `beta` to be set to the literal value `false`; the operation is itself documented as a release version of a formerly beta endpoint that is scheduled to be deprecated on March 31, 2027, at which point `beta=false` becomes the standard, unconditional behavior.

## What it returns or changes

The response is a `Libraries` object with a `libraries` array mixing two shapes: `CustomLibrary` entries (`libraryType: Custom`, `name`) for uploaded files, and `ExternalLibrary` entries (`libraryType: External`, `name`, `version`) for package-manager-style libraries. A `continuationToken` and `continuationUri` are included when more results remain. The optional `continuationToken` query parameter retrieves the next page.

## Who can call it and at what scope

Results are scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs read permission for the environment item, with required delegated scopes of Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports pagination. It is described as the release version of a beta endpoint (Staging_List_Libraries_(beta)) due to be deprecated on March 31, 2027. The common error `EnvironmentLibrariesNotFound` is returned when the environment has no staging libraries. A 429 response includes a `Retry-After` header.
