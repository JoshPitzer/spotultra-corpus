---
plane: Fabric
spotultra_id: "725"
operation_id: RecoverableItems_ListRecoverableItems
capability: workspaces-folders/recoverable-items/list-recoverable-items
method: GET
path: /v1/workspaces/{workspaceId}/recoverableItems
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 725 — RecoverableItems_ListRecoverableItems

## Spec source

`tools/sources/authoring/workspaces-folders/actions/recoverable-items.json` — the operation located by `"x-spotultra-spotultra-id": "725"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/recoverableItems`, operation `RecoverableItems_ListRecoverableItems`.

"Lists recoverable items in a workspace."

"## Permissions"

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Paginated reports

On 2026-12-27 (UTC), in a development tenant, two paginated reports were deleted with Fabric 675,
and this workspace's list of recoverable items stayed empty. Microsoft's
[page on retention and recovery](https://learn.microsoft.com/fabric/admin/retention-recovery)
does not name the type among those that can be recovered.
