---
plane: Fabric
spotultra_id: "842"
operation_id: Items_UpdatePolicySetDefinition
capability: policy-sets/policy-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 842 — Items_UpdatePolicySetDefinition

## Spec source

`tools/sources/authoring/policy-sets/actions/policy-set.json` — the operation located by `"x-spotultra-spotultra-id": "842"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/policySet/swagger.json

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, an update of a policy set created from a scope was refused with 400 `OperationNotSupportedForItem`. Only this tenant was tried.
