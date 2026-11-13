import type { ComponentPropsWithoutRef } from "react";
import styles from "./li.module.css";

export interface LiProps
  extends Omit<ComponentPropsWithoutRef<"li">, "className" | "style"> {}

export function Li({ children, ...props }: LiProps) {
  return (
    <li className={styles.Li} {...props}>
      {children}
    </li>
  );
}
