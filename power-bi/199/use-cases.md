---
plane: PowerBI
spotultra_id: "199"
operation_id: Reports_GenerateTokenForCreateInGroup
capability: reports/report-tokens/generate-token-for-create
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/GenerateToken
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 199 — Reports_GenerateTokenForCreateInGroup

## 1. Letting a customer build their own report from a shared dataset

A SaaS product wants its customers to design their own reports on top of a dataset the vendor maintains, inside the vendor's workspace. Generating a create-scoped embed token for that dataset and workspace lets the embedded Power BI experience open directly into report authoring rather than a static view.

## 2. Applying row-level security to a report being created

An embedding application needs each customer to only see their own data while building a brand-new report on a shared dataset. Including `identities` with row-level security roles in the token request ensures the create experience is already scoped correctly from the first draft.

## 3. Limiting how long a report-creation session can use its token

A customer-facing app wants report-creation sessions to expire quickly for security reasons. Setting `lifetimeInMinutes` on the request shortens the embed token's validity so the create session can't be reused indefinitely.
