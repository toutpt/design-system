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
