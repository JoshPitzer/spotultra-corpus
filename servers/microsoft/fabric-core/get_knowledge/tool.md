Returns Microsoft's markdown guide to an item type's definition: formats, part paths, required parts and examples. Use it before `create_item` with `definition` or `update_item_definition`.

```json
{"server_id":"microsoft/fabric-core","tool":"get_knowledge","arguments":{"topics":["Notebook"]}}
```

## Parameters

Required: `topics`.

| Parameter | Use it when | Example |
|---|---|---|
| `topics` | Always: one or more of `Notebook`, `Dataflow`, `Lakehouse`, `Report`, `SemanticModel`. No other type has a guide. | `["Report","SemanticModel"]` |

## Reply → next call

| Reply shows | Do |
|---|---|
| One text block per topic | Build the definition parts it describes. |
