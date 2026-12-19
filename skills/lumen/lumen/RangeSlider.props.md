# RangeSlider

Source of truth is lumen-react/src/range-slider/RangeSlider.tsx and its spec.md.
Import RangeSlider from @toutpt/lumen-react. Provide a persistent label (string).

- Numeric mode requires finite min and max with max greater than min. Positive step defaults to 1. formatValue(number) returns display and spoken text.
- Ordered mode accepts options (at least two unique string values). Each RangeOption has value, label and optional noninteractive decoration (ReactNode). Positions are evenly spaced. Dense captions collapse.
- Use value for controlled state or defaultValue for initial state (defaults to the first step). Values must match a step or option. onValueChange receives a number or option string.
- Optional name submits the value. disabled prevents interaction and submission. No className or style.
