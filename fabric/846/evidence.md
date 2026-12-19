---
plane: Fabric
spotultra_id: "846"
operation_id: Items_UpdateShareDefinition
capability: shares/share/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 846 — Items_UpdateShareDefinition

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "846"` on the Fabric plane.

## Observed service behavior

The spec does not say that a definition needs a policy. On 2026-12-18 (UTC), in the test tenant, this
operation was sent the definition Fabric 845 had just exported for a share with one lakehouse asset,
one user recipient and no policies (`sharePolicies` empty, after Fabric 911 removed the only one). The
long-running operation failed with error code `VALIDATION_ERROR` and the message `A share must have at
least one policy.` The same definition with one `ShareExpiration` policy (a future UTC
`expirationDateTime`) succeeded. A definition with one policy but no assets and no recipients failed
with `VALIDATION_ERROR` and the message `At least one asset is required to initialize a share.; At
least one recipient is required to initialize a share.` A share can exist without assets, recipients or
policies, but a definition written by this operation must include at least one of each. The contract cannot express a minimum inside an inline definition
payload, so the card states it.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/updateDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/share/swagger.json
