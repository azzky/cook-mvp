import de from "@/messages/de.json";

/**
 * The project ships German only, so there is no locale negotiation here — this
 * is a lookup table, not an i18n runtime. The file layout mirrors next-intl
 * (`messages/<locale>.json`, namespaced keys, `{placeholder}` interpolation),
 * so swapping in the real library later means replacing this module, not the
 * translations or the call sites.
 */
const messages = de;

type Messages = typeof messages;

type MessagePath<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${MessagePath<T[K]>}`;
}[keyof T & string];

export type MessageKey = MessagePath<Messages>;

/**
 * Looks up a dotted key, e.g. `t("Questionnaire.next")`. Values fill
 * `{placeholder}` slots: `t("Questionnaire.progress", { current: 1, total: 4 })`.
 */
export function t(
  key: MessageKey,
  values?: Record<string, string | number>
): string {
  const message = key
    .split(".")
    .reduce<unknown>(
      (node, part) =>
        typeof node === "object" && node !== null
          ? (node as Record<string, unknown>)[part]
          : undefined,
      messages
    );

  // Unreachable while the key type holds; a bad key shows up as itself in the
  // UI rather than as an empty element.
  if (typeof message !== "string") {
    return key;
  }

  if (!values) {
    return message;
  }

  return message.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder
  );
}
