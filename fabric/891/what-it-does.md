---
plane: Fabric
spotultra_id: "891"
operation_id: MicrosoftIQ_AmIInScope
capability: microsoft-iq/microsoft-iq/am-i-in-scope
method: POST
path: /v1/microsoftIQ/amIInScope
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 891 — MicrosoftIQ_AmIInScope

## Operation

POST `/v1/microsoftIQ/amIInScope` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Tells the caller whether Microsoft IQ holds at least one piece of organizational context they are entitled to see, so an application or agent can skip a retrieve call (fabric/892) that would return nothing. "In scope" here means Microsoft IQ context the caller can see, not the OAuth scopes on the token.

The check takes no body and names no Playbook. It covers every Playbook in the tenant, counting only context in sections where the caller holds an effective Microsoft IQ section role of *User* or *Curator*.

## What it returns or changes

This call changes nothing. The 200 response has `inScope`: true when at least one such piece of context exists, false when none does. A caller with no section role, or a tenant with no Playbooks, gets false rather than an error. True does not promise that a given query will match anything, and the amount of context is not revealed. The check fails closed: when the answer cannot be determined, an error is returned, never false.

## Who can call it and at what scope

The answer is computed for the calling identity across the tenant. No resource role is required. Delegated scope: MicrosoftIQ.Read.All. Users, service principals and managed identities are all supported.

## Limitations

Microsoft IQ is in Preview. Documented errors are `Unauthorized` (token missing, invalid or expired), `InsufficientScopes` (token lacks MicrosoftIQ.Read.All) and `InternalError`. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
