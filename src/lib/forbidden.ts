export const FORBIDDEN_PHRASE = "مركز مستقل";

export function findForbiddenPhrase(value: unknown, path = "root"): string[] {
  if (typeof value === "string") {
    return value.includes(FORBIDDEN_PHRASE) ? [path] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => findForbiddenPhrase(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      findForbiddenPhrase(child, `${path}.${key}`),
    );
  }
  return [];
}

export function assertNoForbiddenPhrase(value: unknown, label: string) {
  const hits = findForbiddenPhrase(value, label);
  if (hits.length > 0) {
    throw new Error(
      `Forbidden phrase «${FORBIDDEN_PHRASE}» found at: ${hits.join(", ")}. Use «مركز إقليمي» or «قائمة بذاتها».`,
    );
  }
}
