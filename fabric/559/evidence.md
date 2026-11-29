---
plane: Fabric
spotultra_id: "559"
operation_id: Items_ListReflexes
capability: reflexes/reflex/list
method: GET
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 559 — Items_ListReflexes

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "559"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/reflexes"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/list-reflexes

Returns a list of Reflexes from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes`, with three optional query parameters: `recursive` (boolean, default true) — when true the listing also descends into subfolders, when false it covers only the folder itself; `rootFolderId` (uuid) — confines the listing to one root folder, with the workspace acting as root if it is omitted; `continuationToken` (string) — fetches the following page.
200 response schema is `Reflexes`: `value` (array of `Reflex`), plus `continuationToken` and `continuationUri` when more results remain.
Sample response entry: an object in `value` with `id` (uuid string), `displayName` and `description` (strings), `type` (always-present string, `Reflex` for this item), `workspaceId` (uuid string), and `sensitivityLabel.id` (uuid string).
`Reflex` object fields: `id`, `displayName`, `description`, `type` (`ItemType`, value `Reflex`), `workspaceId`, `folderId`, `tags` (`ItemTag[]`), `defaultIdentity` (a `Principal`), `sensitivityLabel`.
429 response: the call hit the service's rate limit; a `Retry-After` header gives the number of seconds the client has to pause before it sends more requests.
Other error codes: `InvalidItemType` — invalid item type.

### https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction

Fabric Activator (also referred to as Data Activator) is a no-code event detection engine that transforms data streams into automated actions; it automatically triggers actions when specific patterns or conditions are detected in data sources.
A reflex holds all the information necessary to connect to data, monitor for conditions, and act; it is the item type the Reflex REST API operations (list, create, get, update, delete, and definition operations) manage.

## Upstream change

The spec copy was brought to `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
