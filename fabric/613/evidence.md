---
plane: Fabric
spotultra_id: "613"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

## Spec source

`tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` — the operation located by `"x-spotultra-spotultra-id": "613"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/spark-job-definition-livy-sessions.json` (spec record)

"Returns a list of livy sessions from the specified item identifier (beta)." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true"]["get"].description`) The page states no deprecation date and no replacement-version or breaking-change language for this operation. Callers must specify `true` for the `beta` query parameter.
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true"]["get"].description`)
Permissions: "The caller must have *read* permissions for the spark job definition." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true"]["get"].description`)
Required Delegated Scopes: "SparkJobDefinition.Read.All or SparkJobDefinition.ReadWrite.All or Item.Read.All or Item.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sparkjobdefinition/livy-sessions/list-livy-sessions(beta)

Title: the List Livy Sessions (beta) page in the Livy Sessions group.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
This version's query parameters additionally include `submittedDateTime`, `endDateTime`, `state` (with values such as NotStarted, InProgress, Cancelled, Failed, Succeeded, Unknown), and `submitter.Id`, alongside `continuationToken` — filters not present on the stable version.
Response schema is the same `LivySessions` paginated `value` array of `LivySession` objects as the stable version.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, the session of a Spark job that waited for its start had the `state` `Not Started`, with a space. The specification writes `NotStarted`, which was not seen.

The filter `state` does not find such a session reliably. With `Not Started` the request was refused with 400 `BadRequest`. With `NotStarted` the list held the session in the first seconds of its wait, and came back empty later.

## Upstream change

The spec copy was brought to `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+item.variableReference]`
- `response.variants[200].members[value].items.members[+creatorItem.variableReference]`
