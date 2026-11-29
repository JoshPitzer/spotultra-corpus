---
plane: Fabric
spotultra_id: "258"
operation_id: Staging_ImportExternalLibraries
capability: spark/staging-libraries/import-external-libraries
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 258 — Staging_ImportExternalLibraries

## Spec source

`tools/sources/authoring/spark/actions/staging-libraries.json` — the operation located by `"x-spotultra-spotultra-id": "258"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-libraries.json` (spec record)

This API allows file upload at a time. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries"]["post"].description`)
Permissions: Write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/import-external-libraries

Upload spark external libraries as an `environment.yml` file into environment. It overrides the list of existing external libraries in environment.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries`.
URI parameters: `workspaceId` (path, required), `environmentId` (path, required) — no query parameters.
Example request: `POST .../staging/libraries/importExternalLibraries` (body is the environment.yml file content; spec marks `consumes: application/octet-stream`).
200 response has no body.
Common error: `EnvironmentValidationFailed` — provide a valid environment.yml.
429 response returns a `Retry-After` header.

## Binary request body

### Captured source

This operation consumes `application/octet-stream` and declares a required binary request root —
`{"type":"string","format":"binary"}`. The source also carries an explicit, bounded declaration
of how that root may be carried: content type `application/octet-stream`, input encoding
`base64`. It states no maximum size, because the captured source states none for this
operation: the service decides. The declaration is made on this
operation alone and is not shared with, or inferred from, any sibling. It follows from the
declared `format: binary` root, not from the content: an `environment.yml` is plain YAML text and
is carried the same way. The MCP owns decoding, bound enforcement and dispatch.

### Boundary

The declaration asserts nothing about arbitrary binary
roots, about multipart bodies, about streamed uploads or about binary responses. A binary root
without this exact explicit declaration remains unsupported. The file bytes must arrive
as canonical standard padded RFC 4648 Base64; raw text, the
URL-safe alphabet, missing padding, inserted whitespace, implicit UTF-8 conversion, and guessed bytes are all refused.
