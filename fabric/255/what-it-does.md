---
plane: Fabric
spotultra_id: "255"
operation_id: Staging_Delete_Custom_Library_(beta)
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 255 — Staging_Delete_Custom_Library_(beta)

## Operation

DELETE `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is the beta version of deleting a library from a Fabric environment's staging area. Unlike its stable sibling, the library name is not part of the URL path: the path only names the workspace and environment, and the library to delete is identified by a required `libraryToDelete` query parameter, whose value must include the file's extension (for example `samplefile.jar`). It supports deleting one file at a time. The spec's own summary for this operation does not itemize supported file formats, while its stable sibling's summary explicitly lists .jar, .py, .whl, and .tar.gz. Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/260 (`Staging_DeleteCustomLibrary`) instead.

The spec marks this as a Beta release provided for evaluation and development purposes only, not recommended for production use, and scheduled for deprecation on March 31, 2027 in favor of the stable version, which moves the library name from a query parameter into the URL path.

## What it returns or changes

A successful call removes the named library from the environment's staging area; the 200 response carries no body.

## Who can call it and at what scope

The change is scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs write permission for the environment item. Per the spec, the required delegated scope is `Environment.ReadWrite.All` (the spec does not list `Item.ReadWrite.All` as an alternative for this operation). Supported identities are user, service principal, and managed identity.

## Limitations

Only one file can be deleted per request. This is a Beta release, not recommended for production use, scheduled for deprecation on March 31, 2027. An invalid or missing library name returns the `EnvironmentValidationFailed` error. A 429 response includes a `Retry-After` header.

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/260 (`Staging_DeleteCustomLibrary`) instead.
