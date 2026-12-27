---
plane: Fabric
spotultra_id: "891"
operation_id: MicrosoftIQ_AmIInScope
capability: microsoft-iq/microsoft-iq/am-i-in-scope
method: POST
path: /v1/microsoftIQ/amIInScope
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 891 — MicrosoftIQ_AmIInScope

## Use this when

- I am building an agent and want to know whether there is any Microsoft IQ context for this user before retrieving.
- I want to avoid an empty retrieve call for users who have no Microsoft IQ section role.
- I want to check that a service principal has been given access to Microsoft IQ context.
