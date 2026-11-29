import { enumerableItemMembers } from "./contract.mjs";
import { CONFIG, PUBLISHED_CONTRACT, SECTIONS } from "./settings.mjs";

const CONTRACT_KEYS = new Set(PUBLISHED_CONTRACT.topKeys);
const PARAMETER_BLOCK_KEYS = new Set(CONFIG.input_format.keys.parameter_block);
const BODY_KEYS = new Set(PUBLISHED_CONTRACT.bodyKeys);
const ROOT_KEYS = new Set(CONFIG.input_format.keys.root);
const MEMBER_KEYS = new Set(CONFIG.input_format.keys.member);
const ITEMS_KEYS = new Set(CONFIG.input_format.keys.items);

export function contractInputProblems(contract) {
  const problems = [];
  const unknown = (where, value, known) => {
    for (const key of Object.keys(value)) if (!known.has(key)) problems.push({ code: "contract_key_unknown", detail: { at: where, key } });
  };
  const items = (where, value, depth) => {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return problems.push({ code: "contract_member_shape_unreadable", detail: { at: where, problem: "items_not_object" } });
    unknown(where, value, ITEMS_KEYS);
    if (value.members !== undefined && !enumerableItemMembers(value, depth)) problems.push({ code: "contract_member_shape_unreadable", detail: { at: where, problem: "items_members_not_enumerable" } });
    if (value.members !== undefined) members(`${where}.members`, value.members);
    if (value.items !== undefined) {
      if (value.type !== "array") problems.push({ code: "contract_member_shape_unreadable", detail: { at: where, problem: "items_outside_array" } });
      items(`${where}.items`, value.items, depth + 1);
    }
  };
  const members = (where, list) => {
    if (!Array.isArray(list)) return problems.push({ code: "contract_member_shape_unreadable", detail: { at: where, problem: "members_not_list" } });
    list.forEach((m, index) => {
      const at = `${where}[${index}]`;
      if (m === null || typeof m !== "object" || Array.isArray(m) || typeof m.name !== "string" || m.name === "") {
        problems.push({ code: "contract_member_shape_unreadable", detail: { at, problem: "member_without_name" } });
        return;
      }
      unknown(`${at}(${m.name})`, m, MEMBER_KEYS);
      if (m.members !== undefined) {
        if (m.type !== "object") problems.push({ code: "contract_member_shape_unreadable", detail: { at: `${at}(${m.name})`, problem: "members_outside_object" } });
        members(`${at}.members`, m.members);
      }
      if (m.items !== undefined) {
        if (m.type !== "array") problems.push({ code: "contract_member_shape_unreadable", detail: { at: `${at}(${m.name})`, problem: "items_outside_array" } });
        items(`${at}(${m.name}).items`, m.items, 1);
      }
    });
  };
  unknown("", contract, CONTRACT_KEYS);
  for (const section of SECTIONS) {
    const block = contract[section];
    if (block === undefined) continue;
    if (block === null || typeof block !== "object" || Array.isArray(block)) {
      problems.push({ code: "contract_member_shape_unreadable", detail: { at: section, problem: "section_not_object" } });
      continue;
    }
    unknown(section, block, section === "body" ? BODY_KEYS : PARAMETER_BLOCK_KEYS);
    if (section === "body" && block.root !== undefined) {
      unknown("body.root", block.root, ROOT_KEYS);
      if (block.root.items !== undefined) items("body.root.items", block.root.items, 2);
      if (block.members !== undefined && block.root.type !== "object") problems.push({ code: "contract_member_shape_unreadable", detail: { at: "body", problem: "members_outside_object_root" } });
    }
    if (block.members !== undefined) members(`${section}.members`, block.members);
  }
  return problems;
}
