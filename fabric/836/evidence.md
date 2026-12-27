---
plane: Fabric
spotultra_id: "836"
operation_id: Items_CreatePolicySet
capability: policy-sets/policy-set/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 836 — Items_CreatePolicySet

## Spec source

`tools/sources/authoring/policy-sets/actions/policy-set.json` — the operation located by `"x-spotultra-spotultra-id": "836"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/policySet/swagger.json

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, creates with a definition, for the scopes `Tenant` and `Capacity`, were refused with 400 `UnsupportedItemType`. Creates with `creationPayload.scope` succeeded. Only this tenant was tried.
