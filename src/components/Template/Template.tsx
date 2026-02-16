import Image from "next/image";
import styles from "./Template.module.scss";

interface TemplateProps {
  children: React.ReactNode;
  onBack?: () => void;
}
export function Template(props: TemplateProps) {
  const { children, onBack } = props;

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        {onBack && (
          <button type="button" className={styles.backButton} onClick={onBack}>
            <Image src="/back.svg" alt="Back" width={24} height={24} />
          </button>
        )}
        <Image src="/clash.svg" alt="Clash of Clans" width={30} height={27} />
        <span className={styles.logo}>Builder Timeline</span>
      </header>
      <div className={styles.content}>{children}</div>
    </main>
  );
}
