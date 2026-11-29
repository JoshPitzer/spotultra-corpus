---
plane: Fabric
spotultra_id: "711"
operation_id: Items_DeletePlan
capability: plans/plans/delete-plan
method: DELETE
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 711 — Items_DeletePlan

## Spec source

`tools/sources/authoring/plans/actions/plans.json` — the operation located by `"x-spotultra-spotultra-id": "711"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `plan/swagger.json`, path key
`/workspaces/{workspaceId}/plans/{planId}`, operation `Items_DeletePlan`.

"Deletes the specified plan."

"Deletes the specified plan."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
