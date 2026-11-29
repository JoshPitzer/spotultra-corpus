---
plane: Fabric
spotultra_id: "261"
operation_id: Staging_UploadCustomLibrary
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 261 — Staging_UploadCustomLibrary

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation uploads a single custom Spark library file into the staging area of a Fabric environment. The name of the library being uploaded — including its file extension, for example `samplefile.jar` — is given directly in the URL path as the `libraryName` segment, and the file's bytes are sent as the raw request body. Only one file can be uploaded per call, and the supported formats are .jar, .py, .whl, and .tar.gz.

The request body must be sent with `Content-Type: application/octet-stream`. The maximum request size allowed is 100MB, and network issues may impact the upload and result in timeouts.

## What it returns or changes

A successful call adds (or replaces) the named custom library file in the environment's staging area; the 200 response carries no body. The uploaded library becomes visible in the environment's staged-library listing until the environment is published or the library is deleted.

## Who can call it and at what scope

The change is scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs write permission for the environment item, with required delegated scopes of Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Only one file can be uploaded per request. The maximum request size allowed is 100MB. Network issues may impact the upload size and may result in timeouts. The library name in the URL must include a valid extension (.jar, .py, .whl, .tar.gz); an invalid format returns the `EnvironmentValidationFailed` error. A 429 response includes a `Retry-After` header.
