The full new definition: `{"definition":{"format":"<format>","parts":[...]}}`. It replaces the whole definition, not a patch.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<pipeline id>","Details":{"definition":{"parts":[{"path":"pipeline-content.json","payload":"<base64>","payloadType":"InlineBase64"}]}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<notebook id>","Details":{"definition":{"format":"ipynb","parts":[{"path":"notebook-content.ipynb","payload":"<base64 .ipynb>","payloadType":"InlineBase64"}]}}}}
```

- `definition.parts[]` (required, non-empty): `path`, `payload` (base64 of the file), `payloadType` `InlineBase64`.
- `definition.format`: type-specific; give it when the parts are not in the type's default format (Notebook `.ipynb` parts need `ipynb`).
- Send every required part of the type; `get_knowledge` lists them.

Errors:
- Gateway `arguments_invalid` at `/Details/definition`, `rule: required`: `Details` lacks `definition`; nothing was sent.
- `errorCode: InvalidInput`, "Parts: Must be a non-empty collection with no null elements": `parts` is empty.
- `errorCode: UnknownError`, "Unexpected character encountered while parsing value": a payload is not valid content for its part (DataPipeline). For long-running types the same problem shows as `Failed` in the operation check.
