Tells whether a GUID or Power BI URL is a semantic model or a report, gives its workspace and the tool to call next. Use it for an ID or link of unknown type; with a known report or model ID, call `GetReportMetadata` or `GetSemanticModelSchema` directly. Same tool and replies as `microsoft/fabric-iq` `ResolveFabricItem`; use that server unless it is unavailable.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ResolveFabricItem","arguments":{"fabricItemId":"<item id>"}}
```

## Parameters

Required: `fabricItemId`.

| Parameter | Use it when | Example |
|---|---|---|
| `fabricItemId` | Always: an item GUID, or a report or semantic model URL. | `"<item id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `itemType: SemanticModel` | `GetSemanticModelSchema` with `fabricItemId` as `artifactId`. |
| `itemType: Report` | `GetReportMetadata` with `fabricItemId` as `reportObjectId`. |
| No `workspaceId` | Normal for a `/datahub/datasets/` URL; the other tools need only the item ID. |
| `Error.Code: ArtifactNotFound` | Not a model or report, no access, or a report not resolvable yet (seen for a report created hours earlier): if it should be a report or model, call `GetReportMetadata` or `GetSemanticModelSchema` with the GUID. |
| `Error.Code: InvalidArtifactCitationMetadata` | Seen for the URL of a report whose GUID gives `ArtifactNotFound`: same as that row. |
| `Error.Code: InvalidArgument` | Not a GUID or a recognized URL: pass the bare GUID. |
