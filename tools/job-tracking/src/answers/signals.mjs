import { bodyAddress, hasHeader, hasMember, headerAddress } from "../addresses.mjs";
import { settings } from "../config.mjs";
import { acceptedStatus, enumValues } from "../contract.mjs";
import { say } from "../messages.mjs";

export function signals(corpus, variant) {
  const found = [];
  if (variant.status === acceptedStatus(corpus)) found.push({ text: say("signalStatus", { status: variant.status }) });
  for (const name of settings.signals.headers) if (hasHeader(variant, name)) found.push({ text: say("signalHeader", { name }), address: headerAddress(name) });
  for (const member of variant.members ?? []) {
    if (member.enum_ref === undefined) continue;
    const pending = enumValues(corpus, member.enum_ref).filter((value) => settings.signals.pendingValues.includes(value));
    if (pending.length) found.push({ text: say("signalMember", { name: member.name, values: pending.join(settings.words.list) }), address: bodyAddress(member.name) });
  }
  return found;
}

export function handles(operation, variant) {
  const { bodyMember, locationHeader, operationLink } = settings.signals;
  const found = [];
  if (hasMember(variant, bodyMember)) found.push({ text: say("handleBody", { name: bodyMember }), address: bodyAddress(bodyMember) });
  if (hasHeader(variant, locationHeader)) found.push({ text: say("handleHeader", { name: locationHeader }), address: headerAddress(locationHeader) });
  const response = operation.found?.operation.responses?.[String(variant.status)];
  for (const [name, header] of Object.entries(response?.headers ?? {})) {
    const address = headerAddress(name);
    if (String(header.description ?? "").includes(operationLink) && !found.some((entry) => entry.address === address)) found.push({ text: say("handleLink", { name }), address });
  }
  return found;
}

export const addressesOf = (entries) => [...new Set(entries.map((entry) => entry.address).filter((address) => address !== undefined))].sort();
