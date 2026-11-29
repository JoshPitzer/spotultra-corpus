---
plane: Fabric
spotultra_id: "650"
operation_id: Items_GetVariableLibraryDefinition
capability: variable-libraries/variable-library/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 650 — Items_GetVariableLibraryDefinition

## 1. Exporting a variable library for source control

A platform engineer wants to check a variable library's content into a source control repository as part of a CI/CD process. Retrieving the definition returns the library's variables, value sets, and settings files as payloads that can be decoded and committed.

## 2. Reviewing values before a deployment stage change

Before promoting a deployment pipeline stage, a release manager needs to confirm exactly which values a variable library will supply at that stage. Getting the definition surfaces the current value sets so they can be checked before the deployment proceeds.

## 3. Diagnosing an unexpected parameterized deployment result

An engineer notices that a deployed item picked up an unexpected variable value and needs to see what the variable library actually contains right now. Retrieving the library's definition shows the exact variables and value sets in effect, letting them trace the discrepancy.
