import { z } from "zod";

const TimedEntitySchema = z.object({
  data: z.number(),
  timer: z.number().optional(),
});

export const ClashExportSchema = z.object({
  tag: z.string(),
  timestamp: z.number(),
  buildings: z.array(TimedEntitySchema),
  heroes: z.array(TimedEntitySchema),
  spells: z.array(TimedEntitySchema),
  traps: z.array(TimedEntitySchema),
  siege_machines: z.array(TimedEntitySchema),
  pets: z.array(TimedEntitySchema),
  units: z.array(TimedEntitySchema),
});
