---
plane: Fabric
spotultra_id: "256"
operation_id: Staging_Upload_Custom_Library_(beta)
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 256 — Staging_Upload_Custom_Library_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is the beta version of uploading a Spark library into a Fabric environment's staging area. Unlike its stable sibling, the library name is not part of the URL: the path only names the workspace and environment, and the file is sent as the body of a `multipart/form-data` request (the spec does not itemize a named form field beyond specifying this content type). One file is uploaded per call, and per the spec the supported formats are .jar, .py, .whl, .tar.gz, or `environment.yml` — the beta contract additionally accepts an environment.yml file through this same upload call, a format the stable version's own record does not list. Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/261 (`Staging_UploadCustomLibrary`) instead.

The spec marks this as a Beta release provided for evaluation and development purposes only, not recommended for production use, and scheduled for deprecation on March 31, 2027 in favor of the stable version, which moves the library name into the URL path and switches the content type to `application/octet-stream`.

## What it returns or changes

A successful call adds the uploaded file to the environment's staging area; the 200 response carries no body. Per the spec, the maximum request size allowed is 100MB, and network issues may impact the upload and result in timeouts.

## Who can call it and at what scope

The change is scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs write permission for the environment item. Per the spec, the required delegated scope is `Environment.ReadWrite.All` (the spec does not list `Item.ReadWrite.All` as an alternative for this operation). Supported identities are user, service principal, and managed identity.

## Limitations

Only one file can be uploaded per request. The maximum request size allowed is 100MB. Network issues may impact the upload size and may result in timeouts. This is a Beta release, not recommended for production use, scheduled for deprecation on March 31, 2027. An invalid file format returns the `EnvironmentValidationFailed` error. A 429 response includes a `Retry-After` header.

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/261 (`Staging_UploadCustomLibrary`) instead.
