# Form pattern

When to use: **every form** in a React app. Query this pattern (`lumen pattern form`) before writing any `<form>` element. It is the single canonical recipe; do not invent a parallel one.

## State and validation: always react-hook-form

Use [`react-hook-form`](https://react-hook-form.com) for all form state, validation, dirty tracking, and error handling. Do not hand-roll form state with `useState` or `useReducer`.

- Create the form with `useForm<T>()` and submit through `handleSubmit`:
  `<Form className={FormStyle.Form} onSubmit={handleSubmit(onValid, onInvalid)}>`. `handleSubmit` calls `preventDefault` and only invokes `onValid` when validation passes.
- Keep the defaults: `mode: "onSubmit"` (validate on submit) and `reValidateMode: "onChange"` (re-check a field once the user edits it after the first submit).
- Native-backed controls: spread `register` onto the Base UI input — `<Input {...register("email", { required: "Email is required" })} />`. Base UI `Input` renders a native `<input>` and forwards props and ref, so `register` works unchanged.
- Non-native Base UI controls (Checkbox, Radio, Switch, Combobox, Slider, NumberField with a custom control): use `Controller` from react-hook-form with the `control` from `useForm`.
- Show each message through the field's error slot, not an ad-hoc div:
  `{errors.email && <Field.Error className={FieldStyle.Error}>{errors.email.message}</Field.Error>}` and mark the root with `invalid={!!errors.email}` so Base UI sets `data-invalid`/`aria-invalid`. Error text must be readable text — never color alone (see `specs/components/text-input.md`).
- Disable the submit button while a request is in flight with `disabled={isSubmitting}`; keep its visible label stable so the accessible name does not change mid-submit.

## Anatomy

Compose Base UI primitives and apply the Lumen style maps from `@toutpt/lumen-baseui-css`; Base UI supplies behavior and accessibility, the style maps supply the classes. Load a Lumen theme stylesheet (`@toutpt/lumen-web-themes`) in the host app first.

```
Form (FormStyle.Form)
└── Field.Root (FieldStyle.Field, invalid={!!errors.x})
    ├── Field.Label (FieldStyle.Label)        — persistent visible label, never placeholder-only
    ├── control: Input (InputStyle.Input) / Checkbox / Combobox / ...
    ├── Field.Description (FieldStyle.Description) — optional helper text
    └── Field.Error (FieldStyle.Error)        — validation message, rendered only when present
```

Required fields get an explicit text cue (“(required)”) in the label or description. A placeholder is never the only label.

## Layout and spacing (design-system rules)

- `FormStyle.Form` already stacks fields vertically with `gap: var(--lumen-space-lg)`. That **is** the standard gap between fields (`spacing.lg`: 24px on touch, 16px on fine pointers). Do not override it with arbitrary pixel values.
- Separate logical groups with `spacing.xl` (`gap-xl` from the `Flex` class map in `@toutpt/lumen-css-modules`, or a `Fieldset` with `FieldsetStyle`). Unrelated groups sit `lg` apart minimum; never use off-scale gaps (10px, 13px) — `specs/03-layout.md`.
- One field per row on compact/medium canvases. Two-column field grids only at the expanded breakpoint, built from `Grid` utilities, with the same `lg` row/column gap.

## Actions

- Exactly **one primary button per form**: `<Button type="submit" data-variant="primary" className={ButtonStyle.Button}>Save</Button>`.
- Cancel is a separate `<Button type="button" data-variant="secondary">` wired to `reset()` or navigation — never `type="submit"`, never a link styled as a button for a destructive cancel.
- Footer row: `Flex` with `flex-row`, `justify-end`, `gap-md` — cancel on the left, primary on the right in LTR (mirrored automatically in RTL via logical properties). On compact widths, stack the actions full-width with the primary first in DOM order.

## Examples

Basic form (profile) — `register` + `handleSubmit` + Base UI + Lumen styles:

```tsx
import { useForm } from "react-hook-form";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import { Button } from "@base-ui/react/button";
import {
  ButtonStyle,
  FieldStyle,
  FormStyle,
  InputStyle,
} from "@toutpt/lumen-baseui-css";
import { Flex } from "@toutpt/lumen-css-modules";

type ProfileForm = { name: string; email: string };

export function ProfileForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileForm>();

  return (
    <Form
      className={FormStyle.Form}
      onSubmit={handleSubmit((values) => console.log(values))}
    >
      <Field.Root className={FieldStyle.Field} invalid={!!errors.name}>
        <Field.Label className={FieldStyle.Label}>Name (required)</Field.Label>
        <Input
          className={InputStyle.Input}
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && (
          <Field.Error className={FieldStyle.Error}>{errors.name.message}</Field.Error>
        )}
      </Field.Root>

      <Field.Root className={FieldStyle.Field} invalid={!!errors.email}>
        <Field.Label className={FieldStyle.Label}>Email (required)</Field.Label>
        <Input
          className={InputStyle.Input}
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: "Enter a valid email" },
          })}
        />
        {errors.email && (
          <Field.Error className={FieldStyle.Error}>{errors.email.message}</Field.Error>
        )}
      </Field.Root>

      <Flex className={`${Flex["flex-row"]} ${Flex["justify-end"]} ${Flex["gap-md"]}`}>
        <Button className={ButtonStyle.Button} data-variant="secondary" type="button">
          Cancel
        </Button>
        <Button
          className={ButtonStyle.Button}
          data-variant="primary"
          type="submit"
          disabled={isSubmitting}
        >
          Save
        </Button>
      </Flex>
    </Form>
  );
}
```

Controlled (non-native) field — `Controller` for a Base UI `Checkbox`:

```tsx
import { Controller, useForm } from "react-hook-form";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxStyle } from "@toutpt/lumen-baseui-css";

type TermsForm = { accept: boolean };

// inside the component:
const { control, handleSubmit } = useForm<TermsForm>();

<Controller
  control={control}
  name="accept"
  rules={{ required: "You must accept the terms" }}
  render={({ field, fieldState }) => (
    <Field.Root className={FieldStyle.Field} invalid={fieldState.invalid}>
      <Checkbox
        className={CheckboxStyle.Checkbox}
        checked={field.value}
        onCheckedChange={field.onChange}
      >
        <Checkbox.Indicator className={CheckboxStyle.Indicator} />
      </Checkbox>
      <Field.Label className={FieldStyle.Label}>I accept the terms</Field.Label>
      {fieldState.error && (
        <Field.Error className={FieldStyle.Error}>{fieldState.error.message}</Field.Error>
      )}
    </Field.Root>
  )}
/>
```

Related knowledge: `lumen component form` and `lumen component field` in `@toutpt/lumen-baseui-css` for the style maps; `lumen util flex` / `lumen util grid` in `@toutpt/lumen-css-modules` for layout utilities; `specs/03-layout.md` for the spacing scale and action-footer rules; `specs/components/text-input.md` for field-level accessibility rules.
