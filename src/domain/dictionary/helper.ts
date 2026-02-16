import dictionary from "./database.json";

export function getEntity(id: number) {
  const category = new Map(Object.entries(dictionary));
  const entity = category.get(id.toString());

  if (!entity) {
    return {
      name: `Estrutura ${id}`,
      type: " - ",
    };
  }

  return {
    name: entity.name,
    type: entity.type,
  };
}
