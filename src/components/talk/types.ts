import type { Scenario } from "@/lib/roleplay";

// Szenario ohne die geheime Rollenbeschreibung der KI – nur das darf in den Browser.
export type PublicScenario = Omit<Scenario, "persona">;

export function publicScenario(s: Scenario): PublicScenario {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { persona, ...rest } = s;
  return rest;
}
