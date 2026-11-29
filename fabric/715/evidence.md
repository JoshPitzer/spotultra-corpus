---
plane: Fabric
spotultra_id: "715"
operation_id: Items_CreatePlan
capability: plans/plans/create-plan
method: POST
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 715 — Items_CreatePlan

## Spec source

`tools/sources/authoring/plans/actions/plans.json` — the operation located by `"x-spotultra-spotultra-id": "715"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `plan/swagger.json`, path key
`/workspaces/{workspaceId}/plans`, operation `Items_CreatePlan`.

"Creates a plan in the specified workspace."

"Creates a new plan in the specified workspace."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Upstream change

The spec copy was brought to `plan/swagger.json` paths["/workspaces/{workspaceId}/plans"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
