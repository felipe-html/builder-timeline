import { ClashExportSchema } from "./schemas";

export function validateClashJson(input: string) {
  try {
    const parsed = JSON.parse(input);
    const result = ClashExportSchema.safeParse(parsed);

    if (!result.success) {
      return {
        valid: false,
        error: result.error.format(),
      };
    }

    if (!result.data) {
      return {
        valid: false,
        error: "Invalid JSON format",
      };
    }

    const buildings = result.data.buildings.filter(
      (building) => building.timer,
    );
    const heroes = result.data.heroes.filter((hero) => hero.timer);
    const spells = result.data.spells.filter((spell) => spell.timer);
    const traps = result.data.traps.filter((trap) => trap.timer);
    const siege_machines = result.data.siege_machines.filter(
      (siege_machine) => siege_machine.timer,
    );
    const pets = result.data.pets.filter((pet) => pet.timer);
    const units = result.data.units.filter((unit) => unit.timer);

    result.data.buildings = buildings;
    result.data.heroes = heroes;
    result.data.spells = spells;
    result.data.traps = traps;
    result.data.siege_machines = siege_machines;
    result.data.pets = pets;
    result.data.units = units;

    //TODO: Adicionar um ID para cada entidade

    return {
      valid: true,
      data: result.data,
    };
  } catch {
    return {
      valid: false,
      error: "Invalid JSON format",
    };
  }
}
