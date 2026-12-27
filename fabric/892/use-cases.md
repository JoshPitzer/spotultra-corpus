---
plane: Fabric
spotultra_id: "892"
operation_id: MicrosoftIQ_Retrieve
capability: microsoft-iq/microsoft-iq/retrieve
method: POST
path: /v1/microsoftIQ/retrieve
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 892 — MicrosoftIQ_Retrieve

## 1. Grounding an agent

A user asks an agent how refund requests over 500 euros are handled. The agent calls fabric/892 with the question as `query.text` and a `tokenBudget` of 1500, and adds the returned summaries to its prompt, most relevant (`rank` 0) first.

## 2. Avoiding duplicates

Over a long conversation an assistant calls fabric/892 several times and uses each result's `identifier` to skip context it has already added.

## 3. Checking first

A client calls fabric/891 first and only calls fabric/892 when `inScope` is true.
