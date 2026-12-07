---
plane: Fabric
spotultra_id: "256"
operation_id: Staging_Upload_Custom_Library_(beta)
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 256 — Staging_Upload_Custom_Library_(beta)

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "256"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

Upload spark library into environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].summary`)
Note: This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. This beta API will be deprecated on March 31, 2027, and replaced by a stable version, available here. The new version introduces breaking changes and is not backward compatible. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`)
This API allows one file upload at a time. The supported file formats are .jar, .py, .whl, .tar.gz, or environment.yml. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`)
Limitations: the maximum request size allowed is 100MB; network issues may impact the upload size and may result in timeouts. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`)
Permissions: Write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`)
Required Delegated Scopes: Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`)
Per the spec (`x-spotultra-spotultra-id: "256"`): summary "Upload spark library into environment." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].summary`) Description states this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use; it will be deprecated on March 31, 2027 and replaced by the stable version (Staging_UploadCustomLibrary), which introduces breaking changes and is not backward compatible. The listed incompatible changes in the Release version: the request URL structure changes so the library name is specified directly in the URL path; the request supports `application/octet-stream` as `Content-Type` instead of `multipart/form-data`.
Spec text: "This API allows one file upload at a time. The supported file formats are .jar, .py, .whl, .tar.gz, or environment.yml." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`)
Spec's own Content-Type section states: "The library file needs to be upload using `Content-Type` as `multipart/form-data`." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"]["post"].description`) (`consumes: ["multipart/form-data"]` in the operation definition.)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/upload-custom-library(beta)

Deprecation Notice: It is recommended to migrate your integration to use the Release version. The following incompatible changes were introduced in the Release version: the request URL structure has changed so the library name to be added is specified directly in the URL path; the request now supports `application/octet-stream` as `Content-Type` instead of `multipart/form-data`.
Content-Type: The library file needs to be upload using `Content-Type` as `multipart/form-data`.
URI Parameters: `environmentId` (path, required, string (uuid)); `workspaceId` (path, required, string (uuid)) — no `libraryName` path parameter is present.
Responses: `200` means the request succeeded; `429` means the rate limit was hit and comes with a `Retry-After` header; other statuses include the common error code `EnvironmentValidationFailed`, which asks for a library in a valid format such as .jar, .py, .whl, .tar.gz or environment.yml.

Limitations per spec: the maximum request size allowed is 100MB; network issues may impact the upload size and may result in timeouts.
Permissions per spec: Write permission for the environment item. Required Delegated Scopes: `Environment.ReadWrite.All` only (no `Item.ReadWrite.All` alternative listed).
Parameters per spec: `workspaceId` (path, required), `environmentId` (path, required) — no `libraryName` path parameter is present.
Common error per spec: `EnvironmentValidationFailed` — provide a library with a valid format such as .jar, .py, .whl, .tar.gz, or environment.yml.
429 response returns a `Retry-After` header per spec.

## Multipart request body

### Captured source

This beta operation consumes `multipart/form-data` — not `application/octet-stream` — and
declares a required scalar binary request root. The captured body description documents the
supported file set as `.jar`, `.py`, `.whl`, `.tar.gz` or `environment.yml`, and that set is
what the filename policy carries. The captured source does not serialize a part name.

### Part name

The part name `file` is taken from a reply on the Microsoft Fabric Community forum, which reports
that a request to this exact beta path carrying the library in a multipart part named `file` received
200: https://community.fabric.microsoft.com/discussions/ac_dataengineering/fabric-api---spark-library-upload-staging-library/4271503/replies/4273543.
Only that part name is taken from it. No other multipart convention is admitted.

### Boundary

The declaration is the sole authority for this operation's multipart wire shape: one part named
`file`, media `application/octet-stream`, input encoding `base64`, a decoded maximum of 104,857,600 bytes, and a closed filename policy. Multipart is a separately declared shape and is
never inferred from a binary root or a media type; no other operation in the corpus carries it.
The bound is the 100MB the spec record above states as the maximum request size, read as
100 × 1,024 × 1,024 bytes and applied to the file. The request also carries the multipart frame
around the file, so at that edge the service decides. A second part, an extra form field, another content type or
encoding, an unknown or unsafe filename, empty or noncanonical Base64, and decoded bytes above
the bound are all refused.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation's description in the Fabric REST API specification (environment/swagger.json paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"].post, commit 3f8600f9, 2026-11-10) says this beta API will be deprecated on March 31, 2027 and replaced by a stable version; the corpus snapshot of August 2026 gave August 31, 2026. The released version is fabric/261 (The released version takes the library name in the path and an application/octet-stream body (POST .../staging/libraries/{libraryName}); the deprecation notice links staging/upload-custom-library.). Read again on 2026-12-06 at commit e2ebfafd (2026-12-01): the description still gives March 31, 2027 and links the same stable version.

- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/environment/swagger.json
- https://github.com/microsoft/fabric-rest-api-specs/blob/e2ebfafd2650b41017d85e5dbfa5cf15af96efd6/environment/swagger.json
