---
plane: Fabric
spotultra_id: "258"
operation_id: Staging_ImportExternalLibraries
capability: spark/staging-libraries/import-external-libraries
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 258 — Staging_ImportExternalLibraries

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation uploads an `environment.yml` file describing external (package-manager-style) libraries into a Fabric environment's staging area. It allows one file upload at a time. Per both the spec and the documentation, this call overrides the entire list of existing external libraries in the environment — it does not merge with or add to the current set, it replaces it wholesale with whatever the uploaded environment.yml specifies.

## What it returns or changes

A successful call replaces the environment's staged external-library set with the contents of the uploaded environment.yml; the 200 response carries no body. Custom libraries (uploaded .jar, .py, .whl, .tar.gz files) staged in the same environment are unaffected — only the external-library set is overridden.

## Who can call it and at what scope

The change is scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs write permission for the environment item, with required delegated scopes of Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Only one file can be uploaded per request. Because the upload overrides the existing external-library set entirely, an incomplete environment.yml will remove any external libraries it omits. An invalid environment.yml returns the `EnvironmentValidationFailed` error ("Provide a valid environment.yml"). A 429 response includes a `Retry-After` header.
