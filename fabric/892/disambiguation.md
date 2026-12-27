---
plane: Fabric
spotultra_id: "892"
operation_id: MicrosoftIQ_Retrieve
capability: microsoft-iq/microsoft-iq/retrieve
method: POST
path: /v1/microsoftIQ/retrieve
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 892 — MicrosoftIQ_Retrieve

## Commonly confused with

### Fabric 891 — MicrosoftIQ_AmIInScope

fabric/891 only says whether any context the caller can see exists; this operation returns the context relevant to a query.

Choose Fabric 891 when: you want a cheap check before retrieving.

### Fabric 14 — Catalog_Search

fabric/14 searches the OneLake catalog for Fabric items by name and description; this operation retrieves Microsoft IQ organizational context by meaning.

Choose Fabric 14 when: you are looking for Fabric items.
