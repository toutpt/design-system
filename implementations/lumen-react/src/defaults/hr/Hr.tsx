import type { ComponentPropsWithoutRef } from "react";
import styles from "./hr.module.css";

export interface HrProps
  extends Omit<ComponentPropsWithoutRef<"hr">, "className" | "style"> {}

export function Hr(props: HrProps) {
  return <hr className={styles.Hr} {...props} />;
}
