export type Ask = { need: string; who: string };
/** Fills in the contact sentence from anywhere on the page. */
export const askFor = ({ need, who }: Ask) => dispatchEvent(new CustomEvent("need", { detail: { need, who } }));
export function onNeed(set: (ask: Ask) => void) {
  const listen = (event: Event) => set((event as CustomEvent<Ask>).detail);
  addEventListener("need", listen);
  return () => removeEventListener("need", listen);
}
