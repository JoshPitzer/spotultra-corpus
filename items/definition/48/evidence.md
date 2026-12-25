# Item definition 48: share

## Source

The definition article that the spec copy links to (`https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/share-definition`) could not be retrieved on 2026-12-23. The entry rests on these sources instead, read the same day:

- [definitionStructure.json](https://github.com/microsoft/json-schemas/blob/main/fabric/item/share/definition/definitionStructure/1.0.0/definitionStructure.json) in Microsoft's json-schemas: the one part, `share.json`, exactly once, and its schema.
- [Share schema](https://developer.microsoft.com/json-schemas/fabric/item/share/definition/share/1.0.0/schema.json): the top-level members, which are required, and how many entries each list takes.
- [Share common schema](https://developer.microsoft.com/json-schemas/fabric/item/share/definition/common/1.0.0/schema.json): assets, recipients and the expiration policy, with their required members, values and defaults.
- [Common auxiliary types](https://developer.microsoft.com/json-schemas/fabric/common/auxiliaryTypes/1.0.0/schema.json): IDs are GUIDs, and a date and time ends in `Z`.
- [Create Share](https://learn.microsoft.com/en-us/rest/api/fabric/share/items/create-share): a sample request whose decoded `share.json` has the schema's shape.
- [Update Share Definition](https://learn.microsoft.com/en-us/rest/api/fabric/share/items/update-share-definition): an update replaces assets, recipients and policies, and the expiration must be in the future. Its sample part is the same.
- `tools/sources/authoring/shares/actions/share.json` (spec copy): an asset must be in the share's workspace, `principalId` is the object ID, and `tenantId` is the recipient's home tenant. These are stated for the operations that change a share's assets and recipients, not for the definition.
- [IQ Sharing overview](https://learn.microsoft.com/fabric/onelake/iq-share/onelake-share-overview): the item types that can be shared, the lakehouses an ontology needs, and that sharing is only across tenants.
- [Create a Share](https://learn.microsoft.com/fabric/onelake/iq-share/create-share) and [Manage a Share](https://learn.microsoft.com/fabric/onelake/iq-share/manage-share): every share requires an expiration date, an expired share cannot be extended, and the invitation URL alone grants no access.
- `fabric/846/evidence.md` and `fabric/908/evidence.md` in this corpus: service behaviour observed on 2026-12-18 (UTC): a definition that was stored, an update refused without a policy, and a recipient in the share's own tenant.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant. **No test named a recipient**, because a recipient is given access to data. Fabric refuses a definition without one, so these tests stored no definition and read none back. They show only what Fabric checks before, or together with, the missing recipient.

One definition is known to be accepted. `fabric/846/evidence.md` records that on 2026-12-18 a definition read from a share, with a lakehouse, a user recipient and one policy, was written back.

To learn more about assets and policies, some rules were tested with the beta operations that add them to an existing share or change its policy (`fabric/905`, `fabric/910` and `fabric/912`), on shares with no recipients. Those results are marked "add operation" or "policy operation". They are not results for the definition.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the sources are read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `share.json` is required | A create with no definition, or with only `.platform`, succeeded and made an empty share |
| `sharePolicies` is required | The schema does not require it, and Microsoft's sample definitions have none. The articles say every share requires an expiration date, and `fabric/846/evidence.md` records an update refused without a policy |
| `recipients` is not limited to other tenants | The overview says same-tenant sharing is not supported, in its section on ontologies. `fabric/908/evidence.md` records that Fabric added a user of the share's own tenant, once that user could read the asset |
| `self` is only for an ontology | The sources do not limit it. Add operation: refused for a lakehouse and an eventhouse with `ShareValidationErrorCode`, which said to use `MirroredOneLake`. Accepted for an ontology. The add operation takes `Self` and stores `self`, the spelling of the schema |
| `shareAs` left out is `MirroredOneLake` | The schema says so, and the spec copy says `Self` for the add operation. Add operation: a lakehouse, a warehouse, an eventhouse, a KQL database, an open mirrored database and an ontology without a data source were each stored as `MirroredOneLake` |
| An ontology can take data from a warehouse | The overview says only ontologies that use lakehouses are supported. Add operation: an ontology bound to a warehouse was accepted together with that warehouse |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `recipients` needs an entry | A create with the member left out or empty was refused with `VALIDATION_ERROR`, and so was an update with it empty |
| `assets` needs an entry | A create with the member left out or empty was refused with `VALIDATION_ERROR`, which named the asset as well as the recipient |
| `item`, `workspaceId`, `itemId`, and the `type` and `expirationDateTime` of a policy are required | A create without any one of them was refused as a definition that could not be imported (`InvalidArtifactMetadataRequestErrorCode`), as was a file that was not JSON |
| `type` of a policy is `ShareExpiration` | Another value was refused in the same way |
| `properties` of a policy is required | A create without it was refused with `VALIDATION_ERROR`, as a malformed policy |
| Exactly one policy | Policy operation: a second expiration was refused with `ShareValidationErrorCode`, which said one policy of each type is allowed |
| `expirationDateTime` is in the future | Policy operation: a past time was refused with `InvalidExpirationDateTime` |
| An expired share cannot be extended | A share whose expiration had passed read `Expired`. Policy operation: a later date was refused with `ShareInTerminalState` |
| `workspaceId` is the share's own workspace | Add operation: a lakehouse in another workspace was refused with `ShareValidationErrorCode` |
| An ontology's data sources are listed too | Add operation: an ontology bound to a lakehouse, and one bound to a warehouse, were each refused on their own with `ShareValidationErrorCode`, for their dependencies. Each was accepted with its source in the same request |
| Item types | Add operation: the types named above were accepted. A notebook was refused as an unsupported type, and an unknown item could not be resolved |

### Not tested

These need a definition that Fabric accepts, and so a real recipient. Each request below, sent without one, got only the refusal for the missing recipient, which does not show that the rest was accepted:

- `$schema` left out, or with another address.
- `referenceType` left out, or with another value.
- `shareAs` with a value outside the list.
- An unknown item, or one in another workspace, as an asset.
- `sharePolicies` left out of a create, two policies, a past time, and a time without `Z`. The policy operation accepted a time without `Z` and stored it as UTC.
- An update of an expired share. Update Share Definition lists no error for it.
- A part with another name than `share.json`. Fabric read its content all the same.

These also need a recipient, and were not sent:

- Every rule about a recipient: `type` and its values; `userPrincipalName`, `email`, both and neither; `principalId` and `tenantId`, present and left out. They need a user and a service principal who agree to be named.
- Whether a recipient in the share's own tenant can accept the share.
- An update that replaces all assets, recipients and policies.
- What a recipient gets from an ontology shared as `self`, shared as `MirroredOneLake`, or bound to a warehouse.

These need something else:

- A mirrored Azure Databricks catalog and Azure Databricks storage: an Azure Databricks workspace and a connection to it.
- The mirrored item types other than open mirroring: a source and a connection for each.

## Decisions

- What an update does is stated from the sources, not from a test.
- `$schema` and `referenceType` are kept until a definition without them has been stored.
- `.platform` is left out. The definition structure does not list it.
- The mirrored item types are not listed one by one. The overview names each, and a mirrored Azure Databricks catalog is not among them, so the entry excludes it.
- The upper limits are left out: 999 assets, 1000 recipients, 256 characters for a user principal name or email, and 5 MB for the file.
- Tenant settings, workspace roles, source-item permissions and regions are left out: they are not part of the definition.
