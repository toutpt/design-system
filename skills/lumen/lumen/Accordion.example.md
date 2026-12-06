Example usage of `Accordion` (`@toutpt/lumen-react`). Self-contained file; maintain with an LLM from `implementations/web/src/stories/Accordion.stories.tsx`.

import { Accordion, AccordionItem } from "@toutpt/lumen-react";

```tsx
<Accordion {...args}>
      <AccordionItem value="details" header="Details">
        Order details, shipping info, and payment method appear here.
      </AccordionItem>
      <AccordionItem value="shipping" header="Shipping">
        Shipping address and delivery preferences.
      </AccordionItem>
      <AccordionItem value="reviews" header="Reviews">
        Customer reviews and ratings.
      </AccordionItem>
    </Accordion>
```

Contained variant — accordion inside a bounded container (fixed height or
flex-limited parent): every header stays visible without scrolling, open
sections share the leftover vertical space equally, and only the open panels'
content region scrolls. Side-panel use case with grouped session lists:

```tsx
<div style={{ height: "480px", border: "1px solid var(--lumen-color-outline)" }}>
      <Accordion variant="contained" type="multiple" defaultValue={["sessions", "activity"]}>
        <AccordionItem value="sessions" header="Sessions">
          {/* long list: scrolls inside the panel, headers stay visible */}
        </AccordionItem>
        <AccordionItem value="activity" header="Activity">
          Working: 1 session.
        </AccordionItem>
        <AccordionItem value="status" header="Status">
          All systems operational.
        </AccordionItem>
      </Accordion>
    </div>
```
