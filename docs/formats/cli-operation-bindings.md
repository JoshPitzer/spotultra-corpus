# CLI operation bindings

The root file `cli-operation-bindings.json` connects the operations used by the SpotUltra CLI server to live API contracts. The document name is `cli-operation-bindings`. Its `operations` object has 34 role keys and 45 bindings. Each role has a `workspace` binding. Eleven roles also have a `personal` binding for My Workspace.

Each binding contains the plane and ID in `id`, the expected operation name in `name`, the API path template in `path` and a `slots` object. The following example is the `read_workspace` entry.

```json
{
  "workspace": {
    "id": "fabric/113",
    "name": "Workspaces_GetWorkspace",
    "path": "/v1/workspaces/{workspaceId}",
    "slots": {
      "workspace": "path:workspaceId"
    }
  }
}
```

The keys in `slots` are inputs supplied by the CLI handler. Values are request addresses in the operation contract. An empty object means no inputs. A personal binding omits the workspace input. A binary upload maps its content to `body:$root`. Shortcut creation maps a target object to the required `body:target` wrapper so the handler can expand its nested fields.

## Maintenance and compatibility

Edit this file by hand when an operation changes. Check the ID, name, path and slots against the [operation contract](operation-contract.md). Run `node tools/cli-bindings/cli.mjs` and `node --test tools/cli-bindings/test/`. These checks reject missing and retired operations, duplicate IDs, administrative routes, mismatched identities, invalid fields and missing required inputs.

MCP loads the table once per CLI runtime. It decides which capabilities, read or write effects and logical inputs each handler supports. It verifies the contract digest and the allowed request slots, rejects administrative routes and retains control of execution. The model read, refresh start and refresh history bindings supply both workspace variants for [Power BI refresh execution](power-bi-refresh-execution.md). The run, history and detail bindings also supply the contracts for [Fabric job execution](fabric-job-execution.md). Fabric status and result reads come from [lifecycle policies](lifecycle-policies.md).

Update the installed corpus and restart MCP when adopting the binding reader. A CLI runtime that cannot load its bindings refuses to start. Existing MCP builds with their own table ignore this file.
