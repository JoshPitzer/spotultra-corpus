---
plane: Fabric
spotultra_id: "97"
operation_id: Tags_UpdateTag
capability: tags/tags/update
method: PATCH
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 97 — Tags_UpdateTag

## Spec source

`tools/sources/authoring/tags/actions/tags.json` — the operation located by `"x-spotultra-spotultra-id": "97"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/tags.json` (spec record)

Permissions: the caller must have administrator rights such as Fabric administrator. (`paths["/v1/admin/tags/{tagId}"]["patch"].description`)
Required Delegated Scopes: `Tenant.ReadWrite.All`. (`paths["/v1/admin/tags/{tagId}"]["patch"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/admin/tags/{tagId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tags/update-tag

Updates the specified tag. (Admin service, API version v1.)
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/admin/tags/{tagId}`.
URI parameter: `tagId` (path, required, uuid).
Request body `UpdateTagRequest`: `displayName` — required string, up to 40 characters.
Responses: 200 OK with `Tag` (`id`, `displayName`, `scope`). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `UnknownError`, `EntityNotFound` (tag ID does not exist), `EntityConflict` (tag display name already exists), `InvalidInput` (invalid tag display name).
Sample request renames a tag by its ID; the response echoes back the tag's `id`, new `displayName`, and unchanged `scope`.
