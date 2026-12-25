# Item definition 31: org-app-audience

## Source

- [Org app audience definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/orgappaudience-definition): the part, its members, which are required, and the two kinds of element reference.
- [JSON schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/orgappaudience/definition/orgAppAudienceDefinition/1.0.0/schema.json), which the article's example names: the same members and limits.
- [Org app definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/orgapp-definition): the elements of the parent app, each with its own `elementId`.
- [Get started with org apps](https://learn.microsoft.com/en-us/power-bi/explore-reports/org-app-items): what access an audience and its settings give.
- [CI/CD for org apps](https://learn.microsoft.com/en-us/power-bi/developer/embedded/org-app-cicd): samples of the file.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of audiences of org apps that held an overview, a section with a report and a notebook, links and another notebook. No person, group or link was given access. Each result is what Fabric answered, or what it returned when the definition was read back, or what the portal showed. The dropped IDs, `itemType`, `itemId`, `tabOrder` and `parentAppId` left out were seen on updates only.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `parentAppId` is an app in the same workspace | Not in the source. An app in another workspace was refused with `FailedToUpdateParentChildRelationship`. An unknown ID and the ID of a notebook were refused too |
| `parentAppId` cannot change | An update with another ID was refused with `InvalidParentAppId` |
| `elementId` must be in the app | The source does not say so. A reference to an ID the app does not have was dropped, and the request succeeded. So was a reference without an `elementId` |
| A section is not referenced | The source does not say so. Refused with `InvalidElementReference` |
| Not only `newtab` links | Not in the source. Refused with `InvalidAudienceContent`. Hidden references that are dropped do not count as other content |
| A hidden reference needs `hasAccessToHiddenContent` | Not in the source. With the setting false, and with it left out, a reference with `isElementHidden` true was dropped. With true it was kept. An update from true to false that sent the hidden references back dropped them |
| `hasAccessToHiddenContent` true adds the rest of the app | Not in the source. Every element of the app that was not sent, except the section, was stored as a hidden reference. Seen on creates with one visible reference and with an empty list, and on an update with one hidden reference |
| `itemType` and `itemId` go together and match the app | Refused with `InvalidElementReference` when `itemType` was left out, when it was another type, and when `itemId` was that of another item |
| An item needs `itemType` and `itemId` | With only `elementId`, the reference was accepted and stored in that form. Fabric then recorded no relation from the audience to the item, as it did when both were sent |
| `folderObjectId` is not in the entry | The source requires it with `itemId`. Fabric filled it in with the workspace ID when it was left out, for an item in the audience's workspace and for one in another |
| `settings` is `required` | The source says it can be left out. Fabric accepted an audience without it and stored `null`. In the portal the app then failed on every load, before anything was drawn, with an error on reading `tabOrder`. The same app with an audience that had `settings` opened. So did an app whose audience was sent with `{}`, which Fabric stored with `hasAccessToHiddenContent` false and `tabOrder` 0. Adding `settings` to its audiences by an update repaired an app that no longer opened |
| `elementReferences` left out | The source requires it. Without it, as with an empty list, the audience was accepted and stored with no elements |
| `$schema` is not in the entry | The source requires it. Without it, or with a version that does not exist, the request succeeded and Fabric stored the 1.0.0 address |

- `definition.json` under another part name was read as if the name were right, and an unknown member was dropped without an error.
- The same element referenced twice was accepted and stored twice.
- An app update did not change its audiences. An element added to the app appeared in none, with `hasAccessToHiddenContent` true or false. A removed element's reference stayed, and still stood after the element was added again with the same `elementId`.
- In the portal an app with five audiences showed an All tab and one tab for each audience. A link whose only references were hidden was in none of them, not even All, neither in the navigation nor on the overview.
- In the portal, a link that its audience listed as visible was in the navigation pane, although the app's definition had it as `isHidden`.
- A link with `embedded` was accepted as the only reference.
- 1001 references to one element were accepted and stored, though the source allows 1000.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `definition.json` is `required` | A create with `.platform` only was refused with `InvalidParentAppId` |
| `parentAppId` | An update without it was refused with `InvalidContent`. `fabric/542/evidence.md` records that a create without a definition was refused with `InvalidParentAppId` |
| `elementId` | Text that is not a GUID was refused |
| `tabOrder` | 2 and -1 were accepted, and text was refused |
| An update replaces everything | Settings and references left out were removed |

### Not tested

- What a member of the audience sees and can open. What the entry says about access rests on Microsoft's page on org apps: a listed item gives read access to it and to a report's semantic model, and `hasAccessToHiddenContent` on one audience opens every item to the users of all. Also whether an item referenced only by its `elementId` opens. It needs a person or group in an audience.
- `itemLogicalId` with an item that got its logical ID from Git. It needs a workspace whose Git connection is initialized.

## Decisions

- `elementReferences` is `required`, because an audience without it shows nothing.
- `$schema` and `folderObjectId` are left out, because nothing is lost without them.
- `itemLogicalId` is left out, because it was refused with `InvalidElementReference`: alone, and beside the right `itemId` and `folderObjectId`. The logical ID was the real one of an item in the same workspace, set with `fabric/802`.
- `.platform` is left out. The source says it is optional.
- Who belongs to the audience is not part of the definition. It is set by sharing the app or the audience.
- The entry says what `hasAccessToHiddenContent` gives, although no test shows it: a wrong use opens data to people, and no error shows it.
- The limit of 1000 references is left out, because Fabric did not enforce it.
- `definition.format` is not mentioned. The operations' contracts have no such member.
