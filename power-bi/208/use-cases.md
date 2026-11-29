---
plane: PowerBI
spotultra_id: "208"
operation_id: Reports_GenerateTokenInGroup
capability: reports/report-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 208 — Reports_GenerateTokenInGroup

## 1. Embedding an existing report for a customer to view

A vendor wants to show a specific, already-published report inside its own customer-facing web app. Generating a view-level embed token for that report and workspace produces the token the embedding SDK needs to render it.

## 2. Letting a customer edit and save their own copy of a report

An embedded analytics product wants customers to tweak a shared template report and save their own version. Setting `accessLevel` to `Edit` and `allowSaveAs` to `true` on the token request lets the customer edit the report and save it as a new one.

## 3. Restricting what an embedded report shows per customer

A multi-tenant application embeds the same report for many customers but needs each one to see only their own rows. Including `identities` with row-level security roles scoped to that report ensures each customer's embedded view is filtered correctly.
