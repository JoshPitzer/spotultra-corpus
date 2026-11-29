---
plane: Fabric
spotultra_id: "558"
operation_id: Copilot_NL_To_KQL_(beta)
capability: kql/nl-to-kql/generate
method: POST
path: /v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 558 — Copilot_NL_To_KQL_(beta)

## 1. Turning a plain-English question into a starting query

An analyst wants to know how many records were added to the Products table today but doesn't know KQL syntax. They describe the question in natural language, along with the cluster URL and database name, and receive a generated KQL query they can run or refine.

## 2. Speeding up query drafting with examples

A team has a house style for how they phrase KQL filters and aggregations. They supply a couple of example natural-language-to-KQL pairs as user shots along with their new question, so the generated query follows the same pattern as their existing queries.

## 3. Continuing a query-building conversation with context

Someone is iterating on a query through a back-and-forth conversation, first asking for a count, then asking to narrow it by a date range. They pass the prior chat messages along with the new natural-language request so the generated KQL query accounts for what was already discussed.
