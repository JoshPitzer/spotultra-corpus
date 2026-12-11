The operation to run and its fields. Item fields are lists, even for one item; cultures are named like `fr-FR`.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"fr-FR"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"GetDetailsByName","references":[{"name":"de-DE"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"GetDetailsByLCID","lcid":1031}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"ExportTMDL","references":[{"name":"de-DE"}],"tmdlExportOptions":{"serializationOptions":{"includeChildren":true}}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"currentName":"fr-FR","newName":"fr-CA"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"culture_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"fr-CA"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get`, `Delete` | `references[].name` | – |
| `Create` | `definitions[].name` | `annotations` |
| `Update` | `definitions[].name` | `annotations` (null skips, `[]` clears) |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` (translations move with it) | – |
| `ExportTMDL` | `references` (one) | `tmdlExportOptions` (translations with `includeChildren: true`) |
| `GetDetailsByName` | `references[].name` | – |
| `GetDetailsByLCID` | `lcid` | – |
| `GetValidNames` | – | – |
| `GetValidDetails` | – | – |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `Create` does not check the name: `xx-YY` was accepted. Check it first with `GetDetailsByName`.
- `GetValidNames` returns all 811 names (about 10 KB); `GetDetailsByName`/`GetDetailsByLCID` answer for one.
- `Delete` removes the culture's translations too.

Errors:
- `LCID is required for GetDetailsByLCID operation`
