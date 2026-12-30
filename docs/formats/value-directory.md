# operation-contract-value-directory.json

One plain-language instruction per request input of an operation, telling a client agent where the input's value should come from. The value-source layer (`operation-contract-value-source.json`, see [../value-source-format.md](../value-source-format.md)) states the same thing as structured data and takes precedence: the MCP shows these instructions only when that layer is unavailable for the operation.

Location: `{plane}/{id}/operation-contract/operation-contract-value-directory.json`, one per live operation (1,273). A retired operation (see [index.md](index.md)) has none: its contract is kept only as a record, and no form is offered for it. Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.

## Keys

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"operation-contract-value-directory"`. |
| `plane` | string | `Fabric`, `PowerBI`, `OneLake`, `Kusto` or `Graph`. |
| `spotultra_id` | string | The operation number; equals the folder name. |
| `members` | array | One record per request input. Empty for the 32 operations that take no input. 5,320 records in all. |
| `members[].member` | string | The input, as `{section}:{name}`: `host_parameters:`, `path_parameters:`, `query_parameters:`, `header_parameters:` or `body:` followed by the contract member name (dotted for nested object members). A body whose root is not an object is `body:$root`. |
| `members[].instruction` | string | What value to use and where it comes from, in prose. |

## Invariants

All of these hold today.

- `plane` and `spotultra_id` match the folder and the contract.
- `members` lists the contract's top-level request members in contract order (host, path, query, header, body), each once, with three kinds left out:
  - members with a `fixed_value` (136: 107 OneLake query and header members, the `resource` query member of the 12 Fabric Playbook section operations, four query members of each of the 3 driver log reads (`fabric/929` to `931`), the Graph `$select`, `power-bi/235` `$expand` and `kusto/1` `x-ms-readonly`);
  - body discriminator members the contract derives itself (`ownership: derived`; 9, such as `definition.format` and `…referenceType`);
  - the binary body root of 6 OneLake uploads (see Open questions).
- Array elements are not listed separately: the directory names `body:principals` where the value-source file names `body:principals[].id`. So the member lists of the two files agree for 1,017 operations and differ for 256.
- No record has keys other than `member` and `instruction`.
- Every `members[].member` resolves to a member of the operation's contract. `tools/check-corpus` enforces this (check `value-directory`).

## What the MCP does with it

- `packages/server-core/src/execution/form.ts` reads the file on every `operation_form` and `operation_describe`. It requires `plane` to equal the contract's plane, `spotultra_id` to equal the operation number and `members` to be an array; otherwise that operation's form refuses with `operation_value_directory_invalid`. A missing file makes the form fail for that operation.
- `members` is returned as `instructions`, unchecked. `packages/servers/api-operations/src/server/operations.ts` (`withValueSources`) removes `instructions` from the reply whenever the operation's value source loaded, so today clients see them only when the value-source layer is unavailable or that operation's value-source file failed.
- The instruction of a request input whose contract declares `credential_input` is always shown: `packages/server-core/src/execution/form.ts` puts it on that input's slot as `credential_input.instruction`, and the plan's question for the input carries it as `answer_forms.credential_instruction`. It is the only place the corpus tells a client what a credential input takes, so its wording must agree with what the MCP accepts there (an empty value, a value that carries no secret, or a binding name). The instructions of the other inputs in the same object as a credential input (for `power-bi/124` and `127`, the other `credentialDetails` members) are shown too, as the slot's `instruction`, on the plan's optional inputs and in the plan's questions for them (`answer_forms.instruction`), because the value they must take can depend on the credential value.
- `document` and the content of each record are not checked.
- Size limit: 64 KiB per file (`value_directory_max_bytes` in `packages/server-core/config/execution/settings.json`). The largest today is `fabric/378`, 10,544 bytes.

## Example

`power-bi/92/operation-contract/operation-contract-value-directory.json`, complete:

```json
{
  "document": "operation-contract-value-directory",
  "plane": "PowerBI",
  "spotultra_id": "92",
  "members": [
    {
      "member": "path_parameters:datasetId",
      "instruction": "Copy the dataset identifier from mapped earlier results after resolving the dataset named by the task record. Never guess it or ask the person for an opaque identifier."
    }
  ]
}
```

## Open questions

- The 6 live OneLake operations whose body is a binary root (`onelake/15`, `19`, `21`, `49`, `50`, `51`) have no `body:$root` record, while the 8 Fabric operations with a string, binary-string or array root do. Their value-source files do list `body:$root`.
- Whether this file is still maintained alongside the value-source layer, or kept only as a fallback, is not recorded. Nothing checks that the two agree.
