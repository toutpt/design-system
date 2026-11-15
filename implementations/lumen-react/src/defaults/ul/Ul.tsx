import type { ComponentPropsWithoutRef } from "react";
import styles from "./ul.module.css";

export interface UlProps
  extends Omit<ComponentPropsWithoutRef<"ul">, "className" | "style"> {}

export function Ul({ children, ...props }: UlProps) {
  return (
    <ul className={styles.Ul} {...props}>
      {children}
    </ul>
  );
}
