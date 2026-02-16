export type EntityType = {
  data: number;
  timer: number;
};

export type ClashJson = {
  tag: string;
  timestamp: number;
  buildings: EntityType[];
  heroes: EntityType[];
  spells: EntityType[];
  traps: EntityType[];
  siege_machines: EntityType[];
  pets: EntityType[];
  units: EntityType[];
};

/** Chaves de ClashJson cujo valor é EntityType[] (exclui tag e timestamp) */
export type ClashJsonStructureKey = keyof Omit<
  ClashJson,
  "tag" | "timestamp"
>;

export type ValidationResult =
  | { valid: true; data: ClashJson }
  | { valid: false; error: string };

export type SelectOptionType = {
  label: string;
  value: number;
};
