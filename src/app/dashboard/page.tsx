"use client";

import styles from "./page.module.scss";

import { getFromStorage, saveOnStorage } from "@/domain/common/storage";
import { Template } from "@/components/Template/Template";
import {
  storageKeyClashJson,
  storageKeySimulatedClashJson,
} from "@/domain/common/constants";
import {
  ClashJson,
  ClashJsonStructureKey,
  EntityType,
  SelectOptionType,
} from "@/domain/json/types";
import { useEffect, useState } from "react";
import { Upgrade } from "@/components/Upgrade/Upgrade";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { getEntity } from "@/domain/dictionary/helper";
import { calculateUpgradeTimeLeft } from "@/domain/common/utils";

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<ClashJson | null>(null);
  const [simulatedData, setSimulatedData] = useState<ClashJson | null>(null);
  const [structuresList, setStructuresList] = useState<SelectOptionType[]>([]);
  const [constructorPotions, setConstructorPotions] = useState<string>("");
  const [researchPotions, setResearchPotions] = useState<string>("");
  const [builderApprentice, setBuilderApprentice] = useState<string>("");

  const activeModifiers = [
    constructorPotions !== "" &&
      Number(constructorPotions) > 0 &&
      "Poções do construtor",
    researchPotions !== "" &&
      Number(researchPotions) > 0 &&
      "Poções de pesquisa",
    builderApprentice !== "" && "Aprendiz de Construtor",
  ].filter(Boolean) as string[];

  function loadData() {
    const villageJson = getFromStorage<ClashJson>(storageKeyClashJson);
    const simulatedVillageJson = getFromStorage<ClashJson>(
      storageKeySimulatedClashJson,
    );

    if (!villageJson) {
      router.push("/inicio");
      return;
    }

    getStructuresList(villageJson);
    setData(villageJson);
    simulatedVillageJson && setSimulatedData(simulatedVillageJson);
  }

  function getStructuresList(villageJson: ClashJson) {
    const {
      buildings,
      heroes,
      spells,
      traps,
      siege_machines,
      pets,
      units,
      timestamp,
    } = villageJson;

    const selectOptions: SelectOptionType[] = [];

    const structuresTypeList = [
      "buildings",
      "heroes",
      "spells",
      "traps",
      "siege_machines",
      "pets",
      "units",
    ];
    const structureList = {
      buildings,
      heroes,
      spells,
      traps,
      siege_machines,
      pets,
      units,
    };

    for (const type of structuresTypeList) {
      for (const entity of structureList[type as keyof typeof structureList]) {
        const entityTranslated = getEntity(entity.data);

        const { days, hours, minutes, remainingMs } = calculateUpgradeTimeLeft(
          timestamp,
          entity.timer,
        );

        let entityLabel = entityTranslated.name;

        if (remainingMs <= 0) {
          continue;
        }

        if (days == 0) {
          entityLabel = entityLabel.concat(` - ${hours}h ${minutes}m`);
        }

        if (days > 0) {
          entityLabel = entityLabel.concat(` - ${days}d ${hours}h`);
        }

        selectOptions.push({
          label: entityLabel,
          value: entity.data + entity.timer,
        });
      }
    }

    setStructuresList(selectOptions);
  }

  useEffect(loadData, []);

  function handleSimulateProjection() {
    const villageJson = getFromStorage<ClashJson>(storageKeyClashJson);

    if (!villageJson) {
      router.push("/inicio");
      return;
    }

    const {
      buildings,
      heroes,
      spells,
      traps,
      siege_machines,
      pets,
      units,
      timestamp,
    } = villageJson;

    const structuresTypeList = [
      "buildings",
      "heroes",
      "spells",
      "traps",
      "siege_machines",
      "pets",
      "units",
    ];

    const structureList = {
      buildings,
      heroes,
      spells,
      traps,
      siege_machines,
      pets,
      units,
    };

    const constructorStructures = ["buildings", "heroes"];
    const researchStructures = [
      "spells",
      "traps",
      "siege_machines",
      "pets",
      "units",
    ];

    const constructorReductionTime = Number(constructorPotions) * 9 * 3600;
    const researchReductionTime = Number(researchPotions) * 23 * 3600;
    const builderApprenticeReductionTime = 5 * 3600;

    let projectedVillageJson: ClashJson = { ...villageJson };

    for (const type of structuresTypeList) {
      const currentStructureList: EntityType[] = [];

      for (const entity of structureList[type as keyof typeof structureList]) {
        // const startMs = timestamp * 100;
        // const finishMs = startMs + entity.timer * 1000;
        // const nowMs = Date.now()

        let currentEntity: EntityType = {
          ...entity,
        };

        const builderApprenticeIsAllocated =
          Number(builderApprentice) === entity.data + entity.timer;

        if (builderApprenticeIsAllocated) {
          currentEntity.timer =
            currentEntity.timer - builderApprenticeReductionTime;
        }

        if (constructorStructures.includes(type)) {
          currentEntity.timer = currentEntity.timer - constructorReductionTime;
        }

        if (researchStructures.includes(type)) {
          currentEntity.timer = currentEntity.timer - researchReductionTime;
        }

        currentEntity.timer = currentEntity.timer < 0 ? 0 : currentEntity.timer;

        currentStructureList.push(currentEntity);
      }

      projectedVillageJson[type as ClashJsonStructureKey] =
        currentStructureList;
    }

    setSimulatedData(projectedVillageJson);
    saveOnStorage(storageKeySimulatedClashJson, projectedVillageJson);
  }

  return (
    <Template onBack={() => router.push("/inicio")}>
      <div className={styles.dashboardContainer}>
        <div className={styles.upgradesContainer}>
          <section className={styles.originalUpgradesContainer}>
            <h1 className={styles.title}>Original</h1>

            {data && data.buildings.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Construções</h1>
                {data.buildings.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="building"
                  />
                ))}
              </section>
            )}

            {data && data.heroes.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Heróis</h1>
                {data.heroes.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="hero"
                  />
                ))}
              </section>
            )}

            {data && data.spells.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Feitiços</h1>
                {data.spells.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="spell"
                  />
                ))}
              </section>
            )}

            {data && data.traps.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Armadilhas</h1>
                {data.traps.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="spell"
                  />
                ))}
              </section>
            )}

            {data && data.siege_machines.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Máquinas de Cerco</h1>
                {data.siege_machines.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="spell"
                  />
                ))}
              </section>
            )}

            {data && data.pets.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Pets</h1>
                {data.pets.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="spell"
                  />
                ))}
              </section>
            )}

            {data && data.units.length > 0 && (
              <section className={styles.section}>
                <h1 className={styles.subtitle}>Tropas</h1>
                {data.units.map((building, key) => (
                  <Upgrade
                    key={key}
                    entity={building}
                    timestamp={data.timestamp}
                    type="spell"
                  />
                ))}
              </section>
            )}
          </section>

          {simulatedData && (
            <section className={styles.originalUpgradesContainer}>
              <h1 className={styles.title}>Simulado</h1>

              {simulatedData && simulatedData.buildings.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Construções</h1>
                  {simulatedData.buildings.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="building"
                      originalTimer={data?.buildings[key].timer}
                    />
                  ))}
                </section>
              )}

              {simulatedData && simulatedData.heroes.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Heróis</h1>
                  {simulatedData.heroes.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="hero"
                      originalTimer={data?.heroes[key].timer}
                    />
                  ))}
                </section>
              )}

              {simulatedData && simulatedData.spells.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Feitiços</h1>
                  {simulatedData.spells.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="spell"
                      originalTimer={data?.spells[key].timer}
                    />
                  ))}
                </section>
              )}

              {simulatedData && simulatedData.traps.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Armadilhas</h1>
                  {simulatedData.traps.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="spell"
                      originalTimer={data?.traps[key].timer}
                    />
                  ))}
                </section>
              )}

              {simulatedData && simulatedData.siege_machines.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Máquinas de Cerco</h1>
                  {simulatedData.siege_machines.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="spell"
                      originalTimer={data?.siege_machines[key].timer}
                    />
                  ))}
                </section>
              )}

              {simulatedData && simulatedData.pets.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Pets</h1>
                  {simulatedData.pets.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="spell"
                      originalTimer={data?.pets[key].timer}
                    />
                  ))}
                </section>
              )}

              {simulatedData && simulatedData.units.length > 0 && (
                <section className={styles.section}>
                  <h1 className={styles.subtitle}>Tropas</h1>
                  {simulatedData.units.map((building, key) => (
                    <Upgrade
                      key={key}
                      entity={building}
                      timestamp={simulatedData.timestamp}
                      type="spell"
                      originalTimer={data?.units[key].timer}
                    />
                  ))}
                </section>
              )}
            </section>
          )}
        </div>

        <h1 className={styles.title}>Configurações de Simulação</h1>

        <section className={styles.settingsContainer}>
          <div className={styles.settingsHeader}>
            <span className={styles.settingsSubtitle}>
              Configure os modificadores de tempo para uma comparação visual.
            </span>
          </div>

          <div className={styles.inputsContainer}>
            <div className={styles.input}>
              <label htmlFor="constructorPotions">Poções do construtor</label>
              <input
                type="number"
                id="constructorPotions"
                min={0}
                placeholder="0"
                value={constructorPotions}
                onChange={(e) => setConstructorPotions(e.target.value)}
              />
              <span>9h de redução cada</span>
            </div>

            <div className={styles.input}>
              <label htmlFor="researchPotions">Poções de pesquisa</label>
              <input
                type="number"
                id="researchPotions"
                min={0}
                placeholder="0"
                value={researchPotions}
                onChange={(e) => setResearchPotions(e.target.value)}
              />
              <span>23h de redução cada</span>
            </div>
          </div>

          <div className={styles.select}>
            <label>Aprendiz de Construtor</label>
            <select
              value={builderApprentice}
              onChange={(e) => setBuilderApprentice(e.target.value)}
            >
              <option value="">Selecione uma estrutura</option>
              {structuresList.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <span>Baseado no nível nas configurações</span>
          </div>

          <div>
            <Button
              text="Simular"
              onClick={handleSimulateProjection}
              type="button"
            />
          </div>
          {activeModifiers.length > 0 && (
            <div className={styles.modifiersContainer}>
              <p>Modificadores ativos:</p>
              <ul>
                {activeModifiers.map((modifier) => (
                  <li key={modifier}>{modifier}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </Template>
  );
}
