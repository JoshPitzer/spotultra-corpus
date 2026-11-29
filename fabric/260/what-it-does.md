---
plane: Fabric
spotultra_id: "260"
operation_id: Staging_DeleteCustomLibrary
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 260 — Staging_DeleteCustomLibrary

## Operation

DELETE `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a single custom Spark library file from the staging area of a Fabric environment. The name of the library to delete — including its file extension, for example `samplefile.jar` — is given directly in the URL path as the `libraryName` segment. It supports deleting one file at a time, and the supported file formats are .jar, .py, .whl, and .tar.gz.

## What it returns or changes

A successful call removes the named custom library file from the environment's staging area; the 200 response carries no body. The library no longer appears in the environment's staged-library listing, and will not be included the next time the environment is published.

## Who can call it and at what scope

The change is scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs write permission for the environment item, with required delegated scopes of Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Only one file can be deleted per request. Deleting a non-existent or invalidly named library returns the `EnvironmentValidationFailed` error ("Provide a name of a valid library"). A 429 response includes a `Retry-After` header.
