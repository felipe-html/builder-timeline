"use client";

import styles from "./page.module.scss";

import { Button } from "@/components/Button/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { validateClashJson } from "@/domain/json/helper";
import { storageKeyClashJson } from "@/domain/common/constants";
import {
  clearStorage,
  getFromStorage,
  saveOnStorage,
} from "@/domain/common/storage";
import { useRouter } from "next/navigation";
import { Template } from "@/components/Template/Template";
import { ClashJson } from "@/domain/json/types";
import { useEffect, useState } from "react";

export default function InicioPage() {
  const router = useRouter();
  const [data, setData] = useState<ClashJson | null>(null);

  const schema = z.object({
    json: z.string().min(1),
  });

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      json: "",
    },
  });

  function loadData() {
    const villageJson = getFromStorage<ClashJson>(storageKeyClashJson);

    if (!villageJson) {
      router.push("/inicio");
      return;
    }

    setData(villageJson);
  }

  useEffect(loadData, []);

  function handleProcessData(data: z.infer<typeof schema>) {
    const result = validateClashJson(data.json);

    if (!result.valid) {
      alert("JSON inválido");
      return;
    }

    saveOnStorage(storageKeyClashJson, result.data);
    router.push("/dashboard");
  }

  function handleDeleteData() {
    clearStorage();
    setData(null);
  }

  function handleContinue() {
    router.push("/dashboard");
  }

  return (
    <Template>
      <main className={styles.main}>
        {data && (
          <section className={styles.section}>
            <h1 className={styles.title}>Vila encontrada: {data?.tag}</h1>
            <p className={styles.description}>
              Encontramos uma vila no seu dispositivo, você pode continuar com
              as melhorias em andamento ou importar novos dados.
            </p>
            <div className={styles.buttonsContainer}>
              <Button text="Continuar" onClick={handleContinue} />
              <Button
                text="Excluir"
                data-theme="danger"
                onClick={handleDeleteData}
              />
            </div>
          </section>
        )}

        <section className={styles.section}>
          <h1 className={styles.title}>Como utilizar</h1>
          <p className={styles.description}>
            O Builder Timeline é um aplicativo que te ajuda a gerenciar suas
            melhorias em andamento e simular utilização de poções.
          </p>
          <p className={styles.description}>
            Para utilizar o Builder Timeline, você precisa exportar os dados da
            sua vila do Clash of Clans. Vá em <strong>Configurações</strong> -{" "}
            <strong>Mais configurações</strong> - na seção{" "}
            <strong>Exportação de dados</strong>, em{" "}
            <strong>Exportar dados da vila em formato JSON</strong>, clique em{" "}
            <strong>Copiar</strong>.
          </p>
          <p className={styles.description}>
            Agora, basta colar o JSON exportado no campo abaixo e clicar em{" "}
            <strong>Processar dados</strong>.
          </p>

          <div className={styles.alert}>
            <p>
              <strong>Importante:</strong> Os dados exportados do Clash of Clans
              não contém informações sensíveis, como senhas ou informações de
              login, apenas os tempos de cada estrutura.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h1 className={styles.title}>Importar dados da vila</h1>
          <p className={styles.description}>
            Cole aqui os dados da sua vila para visualizar as melhorias em
            andamento e simule reduções de tempo.
          </p>
          <form
            onSubmit={handleSubmit(handleProcessData)}
            className={styles.form}
          >
            <textarea
              className={styles.textarea}
              placeholder="Cole aqui o JSON exportado do Clash of Clans"
              {...register("json")}
            ></textarea>

            <Button text="Processar dados" />
          </form>
        </section>
      </main>
    </Template>
  );
}
