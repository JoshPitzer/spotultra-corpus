---
plane: Fabric
spotultra_id: "558"
operation_id: Copilot_NL_To_KQL_(beta)
capability: kql/nl-to-kql/generate
method: POST
path: /v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 558 — Copilot_NL_To_KQL_(beta)

## Use this when

- You have a plain-English question about data in a KQL database or Eventhouse and want it turned into a runnable KQL query, rather than writing the KQL by hand.
- You want to count, filter, or summarize records in a table but don't know KQL syntax and need a query generated from a natural-language description.
- You want to guide the generated query using a few example natural-language-to-KQL pairs, so the result follows a pattern you specify.
- You're building on top of a conversation and want a KQL query generated with the context of prior chat turns taken into account.
- You need a starting KQL query drafted quickly for a KQL Queryset, KQL Dashboard, or Eventhouse item, to review or adjust before running it.
