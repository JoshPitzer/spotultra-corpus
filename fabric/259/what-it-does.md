---
plane: Fabric
spotultra_id: "259"
operation_id: Staging_RemoveExternalLibrary
capability: spark/staging-libraries/remove-external-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 259 — Staging_RemoveExternalLibrary

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a single external (package-manager-style) Spark library from a Fabric environment's staging area. Unlike deleting a custom library file, the library to remove is identified in a JSON request body rather than in the URL path: the body carries the library's `name` and its exact `version`, and the operation allows removing one library at a time.

## What it returns or changes

A successful call removes the named-and-versioned external library from the environment's staged external-library set; the 200 response carries no body. Other external libraries and any staged custom library files are left unaffected.

## Who can call it and at what scope

The change is scoped to the single environment item named in the path, within the given workspace — not tenant-wide. The caller needs write permission for the environment item, with required delegated scopes of Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Only one library can be removed per request, and both `name` and `version` are required in the request body. A malformed or invalid request returns the `EnvironmentValidationFailed` error ("Provide a valid request"). A 429 response includes a `Retry-After` header.
