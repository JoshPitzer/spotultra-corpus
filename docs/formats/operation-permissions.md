# Operation permissions

Each live operation carries one `delegated_scopes` declaration in its [execution identity](execution-identity.md) at `{plane}/{id}/execution-identity.json`. The generator and MCP skip retired operations.

## Meaning

| `kind` | How to interpret the entry |
| --- | --- |
| `required` | Satisfy every group in `all_of`. A group is satisfied by any one scope in its `any_of` list. |
| `none` | The source explicitly says this operation requires no delegated scopes. |
| `unspecified` | The operation has no documented scope value in the source or the requirement remains unresolved. This includes OneLake operations with only resource-level authentication information. |
| `inherited` | A status or result read uses the scope requirements of the initiating request. |
| `application_only` | The operation requires an application identity. Delegated scope evaluation does not apply. |

The group structure for `fabric/212` requires an execution permission and a write permission.

```json
{
  "kind": "required",
  "all_of": [
    { "any_of": ["DataPipeline.Execute.All", "Item.Execute.All"] },
    { "any_of": ["DataPipeline.ReadWrite.All", "Item.ReadWrite.All"] }
  ]
}
```

An optional `when` on a group selects the requests to which it applies. It contains an `input` address and one test. `present: true` includes an explicitly supplied false boolean, `nonempty: true` checks a list, and `equals` tests an exact string. For `body:reports[].allowEdit` the test applies if any report supplies the field. A `context` condition describes a fact outside the available inputs. For example, the contents of a supplied definition may determine whether AutoSync changes. Clients leave that condition unresolved unless they know its value.

A scope beginning with `{itemType}.` is a template. A group's `item_type_from` can supply the item type from a request field, such as `body:type`. When only an ID is available, the generic scope can satisfy the group. An item type mentioned in an example cannot establish which type the ID identifies.

## Maintenance

Run `node tools/permissions/cli.mjs build` followed by `node tools/permissions/cli.mjs check`. The generator reads the operation's pinned authoring spec and execution identity. It accepts known scope section formats and rejects ambiguous combinations. Reviewed exceptions in `tools/rulings/permission-rulings.json` include a reason and the SHA-256 of the normalized source section. If the section changes, review the rule before updating its digest. The generator updates only `delegated_scopes` and preserves the operation’s identity and authority statements.

`node --test tools/permissions/test/` exercises the rules, including conflicting source descriptions and conditional requirements. The repository checks compare each live declaration with a fresh derivation.

## MCP behavior

MCP returns the declaration in `operation_describe.delegated_scopes` and evaluates applicable groups for 401 and 403 diagnostics. The flat `required_scopes` field lists the concrete options for compatibility. Use `scope_requirements` for the grouping and `missing_scope_groups` for unmet groups. When grants are available, `scope_requirements_met` can be true, false or null. Null means the available context cannot decide the result.

The optional directory lookup requires a usable declaration and an eligible grant. MCP retains control of registration, sign-in, consent, token audiences, inspection of current grants and enforcement. Meeting delegated scope requirements alone does not establish access to a resource.
