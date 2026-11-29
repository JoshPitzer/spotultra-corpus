---
plane: Fabric
spotultra_id: "96"
operation_id: Tags_DeleteTag
capability: tags/tags/delete
method: DELETE
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 96 — Tags_DeleteTag

## Spec source

`tools/sources/authoring/tags/actions/tags.json` — the operation located by `"x-spotultra-spotultra-id": "96"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/tags.json` (spec record)

Permissions: the caller must have administrator rights such as Fabric administrator. (`paths["/v1/admin/tags/{tagId}"]["delete"].description`)
Required Delegated Scopes: `Tenant.ReadWrite.All`. (`paths["/v1/admin/tags/{tagId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/tags/delete-tag

Delete the specified tag. (Admin service, API version v1.)
Limitations: maximum 10 requests per one minute per principal (lower than the other tag operations' 25-per-minute limit).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/admin/tags/{tagId}`.
URI parameter: `tagId` (path, required, uuid).
Responses: 200 OK — Tag was deleted successfully (no body). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `UnknownError`, `EntityNotFound` (tag ID does not exist).
Sample request deletes a tag by its ID with no request body.
