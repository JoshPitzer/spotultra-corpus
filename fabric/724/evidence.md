---
plane: Fabric
spotultra_id: "724"
operation_id: Workspaces_GetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/get-inbound-external-data-shares-policy
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 724 — Workspaces_GetInboundExternalDataSharesPolicy

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "724"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares`, operation
`Workspaces_GetInboundExternalDataSharesPolicy`.

"Returns the inbound External Data Shares bypass policy for a workspace. This API is designed to help workspace administrators view whether External Data Shares traffic is allowed to bypass inbound networking restrictions."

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
