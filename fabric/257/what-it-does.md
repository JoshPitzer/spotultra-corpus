---
plane: Fabric
spotultra_id: "257"
operation_id: Staging_ExportExternalLibraries
capability: spark/staging-libraries/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 257 — Staging_ExportExternalLibraries

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation exports the full set of external libraries saved in a Fabric environment's staging area, in YML format — the environment.yml-style text that lists each external (package-manager-style) library and its version. Given a workspace and an environment, it returns that whole external-library set as a single downloadable document rather than as individual structured records.

## What it returns or changes

The 200 response body is delivered as `application/octet-stream`, containing the external libraries' YML text. This is a read operation: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs read permission for the environment item, with required delegated scopes of Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The common error `EnvironmentLibrariesNotFound` is returned when the environment has no staging external libraries. A 429 response includes a `Retry-After` header.
