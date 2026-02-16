import { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

export function Button(props: ButtonProps) {
  const { text, ...rest } = props;

  return (
    <button {...rest} className={styles.button}>
      {text}
    </button>
  );
}
