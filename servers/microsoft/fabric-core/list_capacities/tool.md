Lists the capacities you can use: `id`, `displayName`, `sku` (e.g. `F2`, `FTL64` trial, `A1`, `PP3`), `region`, `state` (`Active` or `Inactive`), and `azureResourceId` for Azure capacities. Use it to pick `create_workspace` `capacityId`, or to read a workspace's `capacityId`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_capacities","arguments":{}}
```

## Parameters

Required: none.

| Parameter | Use it when | Example |
|---|---|---|
| `ContinuationToken` | An earlier reply gave `continuationToken`. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` | Capacities. Place workspaces only on `state: Active` ones. |
