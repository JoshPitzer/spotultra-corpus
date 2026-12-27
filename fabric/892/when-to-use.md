---
plane: Fabric
spotultra_id: "892"
operation_id: MicrosoftIQ_Retrieve
capability: microsoft-iq/microsoft-iq/retrieve
method: POST
path: /v1/microsoftIQ/retrieve
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 892 — MicrosoftIQ_Retrieve

## Use this when

- I want organizational context from Microsoft IQ to ground an agent's answer to a user's question.
- I want agent instructions or other context relevant to a topic, limited to what the caller may see.
- I need to keep retrieved context within a token budget for a model prompt.
