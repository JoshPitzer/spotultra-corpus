---
plane: PowerBI
spotultra_id: "144"
operation_id: Dashboards_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-dashboard-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/GenerateToken
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 144 — Dashboards_GenerateTokenInGroup

## 1. Embedding a customer-facing dashboard in a SaaS product

A software vendor wants their customers to view a Power BI dashboard inside their own application without those customers having Power BI accounts. They generate an embed token scoped to that dashboard and hand it to the embedding SDK on each session.

## 2. Applying row-level security to an embedded dashboard per customer

A multi-tenant application embeds the same dashboard for many customers but each customer should see only their own data. The application generates a token with effective identities specifying the username and roles so row-level security filters the data per viewer.

## 3. Issuing a short-lived token for a temporary embedded view

A support portal shows a dashboard to a user only for the duration of a support session. The application requests a token with a shortened lifetime so access to the embedded dashboard naturally expires when the session ends.
