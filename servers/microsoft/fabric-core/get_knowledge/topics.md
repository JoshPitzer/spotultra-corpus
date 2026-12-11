The item types to explain: any of `Notebook`, `Dataflow`, `Lakehouse`, `Report`, `SemanticModel` (exact case).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_knowledge","arguments":{"topics":["Lakehouse"]}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_knowledge","arguments":{"topics":["Report","SemanticModel"]}}
```

- Ask only for the types you need: each guide is several KB.
- Other types (Warehouse, DataPipeline, ...) have no guide here.

Errors: `[]` → text "Invalid knowledge topics". Another value → gateway `arguments_invalid`, `rule: enum`, with `allowedValues`; nothing was sent.
