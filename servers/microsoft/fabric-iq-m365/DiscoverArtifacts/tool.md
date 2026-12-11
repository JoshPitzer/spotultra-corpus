Searches the tenant for semantic models and reports by words in their names and descriptions. Use it when the person names a model or report but you have no ID; with an ID or link use `ResolveFabricItem`. Same tool and replies as `microsoft/fabric-iq` `DiscoverArtifacts`; use that server unless it is unavailable.

It returned no matches for every query tested, including exact names of existing models and reports. When it finds nothing, list the workspace's items with `microsoft/fabric-core` or ask the person for the link.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"DiscoverArtifacts","arguments":{"searchQuery":"sales"}}
```

## Parameters

Required: `searchQuery`.

| Parameter | Use it when | Example |
|---|---|---|
| `searchQuery` | Always: words from the item's name or topic. | `"sales"` |
| `artifactTypes` | Only some kinds of item. | `["SemanticModel"]` |
| `maxResults` | Other than 5 results (1–50). | `20` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `No artifacts found matching '<searchQuery>'.` | Try other words once, then list workspace items with `microsoft/fabric-core`, or ask for the link. |
| Matches with name, artifact ID and type (not seen live) | `GetSemanticModelSchema` or `GetReportMetadata` with the ID. |
| `Error.Code: InvalidArgument` | Fix the parameter the `Answer` names. |
