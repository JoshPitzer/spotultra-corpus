---
plane: Fabric
spotultra_id: "839"
operation_id: Items_GetPolicySetDefinition
capability: policy-sets/policy-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 839 — Items_GetPolicySetDefinition

## Spec source

`tools/sources/authoring/policy-sets/actions/policy-set.json` — the operation located by `"x-spotultra-spotultra-id": "839"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/policySet/swagger.json

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, reads of the definition of a policy set created from a scope were refused with 400 `OperationNotSupportedForItem`. Only this tenant was tried.
