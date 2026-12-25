---
plane: Fabric
spotultra_id: "891"
operation_id: MicrosoftIQ_AmIInScope
capability: microsoft-iq/microsoft-iq/am-i-in-scope
method: POST
path: /v1/microsoftIQ/amIInScope
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 891 — MicrosoftIQ_AmIInScope

## Commonly confused with

### Fabric 892 — MicrosoftIQ_Retrieve

fabric/892 returns the context relevant to a query; this operation only says whether any context the caller can see exists.

Choose Fabric 892 when: you have a query and want the context itself.

### Fabric 14 — Catalog_Search

fabric/14 searches the OneLake catalog for Fabric items by name and description; this operation is about Microsoft IQ organizational context.

Choose Fabric 14 when: you are looking for Fabric items.
