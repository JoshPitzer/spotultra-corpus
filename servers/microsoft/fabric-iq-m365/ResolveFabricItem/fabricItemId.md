The item to identify: its GUID (preferred), or its Power BI or Fabric URL.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ResolveFabricItem","arguments":{"fabricItemId":"<item id>"}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ResolveFabricItem","arguments":{"fabricItemId":"https://app.powerbi.com/groups/<workspace id>/reports/<report id>"}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ResolveFabricItem","arguments":{"fabricItemId":"https://app.fabric.microsoft.com/groups/<workspace id>/semanticmodels/<semantic model id>"}}
```

- Resolves semantic models and reports only: a Lakehouse or Ontology GUID gives `ArtifactNotFound`.
- A `https://app.powerbi.com/datahub/datasets/<id>` URL resolves without `workspaceId`.
- Error `InvalidArgument` for any other text: "The provided URL is not a recognized Power BI report URL. Expected a URL in the format: https://<host>/groups/<workspaceId>/reports/<reportId> or https://<host>/groups/me/apps/<appId>/reports/<reportId>"
- Error `ArtifactNotFound`: "The requested artifact could not be found, or you do not have access to it."
