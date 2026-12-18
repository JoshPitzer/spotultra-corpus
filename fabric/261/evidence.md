---
plane: Fabric
spotultra_id: "261"
operation_id: Staging_UploadCustomLibrary
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 261 — Staging_UploadCustomLibrary

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "261"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Limitations: the maximum request size allowed is 100MB. Network issues may impact the upload size and may result in timeouts. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["post"].description`)
Permissions: Write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["post"].description`)
URI parameters: `workspaceId` (path, required), `environmentId` (path, required), `libraryName` (path, required) — "The library name to be uploaded. The library name needs to include its extension, for example `samplefile.jar`." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/upload-custom-library

Upload spark library into environment. This API allows one file upload at a time. The supported file formats are .jar, .py, .whl, and .tar.gz.
Content-Type: the library file needs to be uploaded using `Content-Type` as `application/octet-stream`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}`.
Request: `POST .../staging/libraries/{libraryName}`, where the required `libraryName` path parameter (string) is the library file name including its extension, and the required body is the binary file sent as `application/octet-stream`.
200 response has no body.
Common error: `EnvironmentValidationFailed` — provide a library with a valid format such as .jar, .py, .whl, .tar.gz.
429 response returns a `Retry-After` header.

## Binary request body

### Captured source

This operation consumes `application/octet-stream` and declares a required binary request root —
`{"type":"string","format":"binary"}`. The same bounded declaration its beta and Airflow
counterparts carry is made here on this operation alone: content type
`application/octet-stream`, input encoding `base64`, and a decoded maximum of 104,857,600 bytes: the
100MB the spec record above states as the maximum request size, read as 100 × 1,024 × 1,024
bytes. The captured source documents `.jar`, `.py`, `.whl` and `.tar.gz` as the supported
formats and carries the file name in `path:libraryName`, not in the body. This operation is the
GA counterpart of the beta upload and differs from it only in carrying the file name in the path.

### Boundary

The declaration asserts nothing about arbitrary binary
roots, about multipart bodies, about streamed uploads or about binary responses.
`path:libraryName` remains the sole filename and must retain its documented `.jar`, `.py`,
`.whl` or `.tar.gz` suffix. The file bytes must arrive as canonical standard padded RFC
4648 Base64 within the 104,857,600-byte decoded bound; raw text, the URL-safe alphabet, missing
padding, inserted whitespace, implicit UTF-8 conversion, guessed bytes, and content above the
bound are all refused.

## Value source

The path's `libraryName` is the file name of the library this operation uploads. The value-source
layer took it from the environment's staged libraries (Fabric 262), so only a library already
uploaded could be named. The ruling `M-ENVIRONMENT-LIBRARY-NEW` makes it a new name the caller
chooses, found with the same defect in Fabric 143 on 2026-12-17 (UTC).
