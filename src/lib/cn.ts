/**
 * Joins truthy class names into a single string.
 * @param classes - Class names; falsy values are skipped.
 * @returns The space-separated class string.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
