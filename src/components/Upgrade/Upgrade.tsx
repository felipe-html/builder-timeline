"use client";

import styles from "./Upgrade.module.scss";

import { EntityType } from "@/domain/json/types";
import { Calendar } from "../icons/Calendar";
import { Clock } from "../icons/Clock";
import { getEntity } from "@/domain/dictionary/helper";
import { UpgradeType } from "@/domain/dictionary/types";
import { useEffect } from "react";
import Image from "next/image";
import { calculateUpgradeTimeLeft } from "@/domain/common/utils";

interface UpgradeProps {
  entity: EntityType;
  timestamp: number;
  type: UpgradeType;
  originalTimer?: number;
}

export function Upgrade(props: UpgradeProps) {
  const { entity, timestamp, originalTimer } = props;
  const { data, timer } = entity;

  const reductionTime = (originalTimer || 0) - timer;
  const renderReductionTimer =
    originalTimer &&
    timer !== originalTimer &&
    reductionTime !== timer &&
    timer !== 0;

  useEffect(() => {
    getEntityName();
  }, []);

  function getEntityName() {
    const entity = getEntity(data);

    return entity.name;
  }

  function isEntityKnown() {
    return getEntity(data);
  }

  function getUpgradeTimeLeft() {
    const { days, hours, minutes, remainingMs } = calculateUpgradeTimeLeft(
      timestamp,
      timer,
    );

    if (remainingMs <= 0) {
      return "Concluído";
    }

    if (days == 0) {
      return `${hours}h ${minutes}m`;
    }

    return `${days}d ${hours}h`;
  }

  function getUpgradeFinishDate() {
    const { finishMs } = calculateUpgradeTimeLeft(timestamp, timer);
    return new Date(finishMs).toLocaleString();
  }

  function getReductionTime() {
    if (!originalTimer) {
      return " - ";
    }

    const totalMinutes = Math.floor(reductionTime / 60);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);

    if (days == 0) {
      return `${hours}h`;
    }

    return `${days}d ${hours}h`;
  }

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>{getEntityName()}</h1>
      <div className={styles.line}>
        <span>
          <Clock color="var(--text-light)" />
        </span>
        <p className={styles.text}>{getUpgradeTimeLeft()}</p>
      </div>
      <div className={styles.line}>
        <span>
          <Calendar color="var(--text-light)" />
        </span>
        <p className={styles.text}>{getUpgradeFinishDate()}</p>
      </div>
      {!isEntityKnown() && (
        <div className={styles.helpContent}>
          <Image src="/exclamation.svg" width={24} height={24} alt="Help" />

          <p className={styles.helpText}>
            Não foi possível identificar a estrutura, caso seja conhecida por
            você, por favor, reporte para o desenvolvedor.
          </p>
        </div>
      )}

      {renderReductionTimer && (
        <div className={styles.reductionContainer}>
          <p>- {getReductionTime()}</p>
        </div>
      )}
    </section>
  );
}
