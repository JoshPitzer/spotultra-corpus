---
plane: Fabric
spotultra_id: "859"
operation_id: Items_Preview_Share_(beta)
capability: shares/share/preview-share
method: GET
path: /v1/tenants/{producerTenantId}/workspaces/{producerWorkspaceId}/shares/{producerShareId}/preview?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 859 — Items_Preview_Share_(beta)

## 1. Checking an offer before accepting

A consumer receives a share offer from a partner. They call this operation with the producer's tenant, workspace and share IDs, confirm that `producerTenantDetails.verifiedDomainName` is the partner's domain and that `items` lists the expected tables, then create a subscription with fabric/847.

## 2. Reviewing the expiration

Before subscribing, a data steward reads `sharePolicies` and sees a `ShareExpiration` policy ending next month, so they ask the producer for a longer term before accepting.

## 3. Diagnosing access

An automation that previews an offer gets `RecipientAccessDenied`. The service principal it runs as is not a recipient, so the producer adds it with fabric/908 and the preview then succeeds.
