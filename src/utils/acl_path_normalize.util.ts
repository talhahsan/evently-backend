export function normalizeAclPath(path: string) {
  return path
    .replace(/\/[0-9a-fA-F-]{36}(?=\/|$)/g, "/:id")
    .replace(/\/+$/, "");
}
