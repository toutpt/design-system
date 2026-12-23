# RangeSlider examples

Source of truth is lumen-react/src/range-slider/RangeSlider.tsx and its spec.md.

```tsx
import { RangeSlider } from "@toutpt/lumen-react";

<RangeSlider label="Volume" min={0} max={100} step={5} formatValue={(v) => v + "%"} />;

<RangeSlider
  label="Mood"
  options={[
    { value: "sad", label: "Sad", decoration: "🙁" },
    { value: "happy", label: "Happy", decoration: "🙂" },
  ]}
/>;
```
