import type { ComponentPropsWithoutRef } from "react";
import styles from "./form.module.css";

export interface FormProps
  extends Omit<ComponentPropsWithoutRef<"form">, "className" | "style"> {}

export function Form(props: FormProps) {
  return <form className={styles.Form} {...props} />;
}
