# RangeSlider

Implements the range slider spec with a labeled native range input. Numbers
use native min, max and step. Ordered options use zero-based positions with
aria-valuetext set to the option label. A named option slider submits its
string value through a hidden input. Decorative ticks are hidden from AT.

The hit area is 44px tall. At less than 4.5em per tick, captions disappear
and the current value stays above the track. Browser controls draw the native
thumb and track, including in forced colors. See the Numeric, Cost and Mood
stories and the keyboard and mouse tests in web/e2e/range-slider.spec.ts.
