export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function scrollToId(id: string): void {
  if (typeof window === "undefined") {
    return;
  }

  const section = document.getElementById(id);
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
}
