// Minimal className joiner — avoids a clsx/cva dependency for now.
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
