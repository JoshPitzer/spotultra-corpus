---
plane: Fabric
spotultra_id: "891"
operation_id: MicrosoftIQ_AmIInScope
capability: microsoft-iq/microsoft-iq/am-i-in-scope
method: POST
path: /v1/microsoftIQ/amIInScope
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 891 — MicrosoftIQ_AmIInScope

## 1. Skipping empty retrieval

At the start of each conversation an agent calls fabric/891; when `inScope` is false it answers without calling fabric/892.

## 2. Verifying access setup

After a service principal is given the *User* section role on a Playbook section, the integration team calls fabric/891 as that principal and sees `inScope` true.
