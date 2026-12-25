/** Sets the first choice in the contact form from anywhere on the page. */
export const askFor = (need: string) => dispatchEvent(new CustomEvent("need", { detail: need }));
export function onNeed(set: (need: string) => void) {
  const listen = (event: Event) => set((event as CustomEvent<string>).detail);
  addEventListener("need", listen);
  return () => removeEventListener("need", listen);
}
