---
plane: Fabric
spotultra_id: "845"
operation_id: Items_GetShareDefinition
capability: shares/share/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 845 — Items_GetShareDefinition

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "845"` on the Fabric plane.

## Observed service behavior

The spec lists `ShareDefinitionNotAvailable` without saying when a share has a definition to export. On
2026-12-18 (UTC), in the test tenant, this operation was sent a share just created by Fabric 844 with
no definition, so with no assets and no recipients. It answered 400 with error code `VALIDATION_ERROR`
and the message `A share must have at least one asset and one recipient before its definition can be
exported.` A share's definition can be exported
only after it has at least one asset and one recipient. Microsoft Learn's IQ Sharing overview
(https://learn.microsoft.com/fabric/onelake/iq-share/onelake-share-overview) states that IQ Sharing
supports only sharing with other tenants, so a recipient is an identity in another tenant. The
contract cannot express a requirement on the share's state, so the card states it.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/getDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/share/swagger.json
