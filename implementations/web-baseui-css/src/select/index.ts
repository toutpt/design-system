import select from "./select.module.css";
import field from "../field/field.module.css";
import listbox from "../listbox/listbox.module.css";
import option from "../option/option.module.css";
import popover from "../popover/popover.module.css";

/**
 * AutocompleteStyle is a set of CSS classes used to style the Autocomplete component and its subcomponents.
 */
export default {
  /**
   * @example
    <Autocomplete.Trigger className={AutocompleteStyle.Trigger}>
      <LowerIcon />
    </Autocomplete.Trigger>
   */
  Trigger: select.Trigger,
  Backdrop: select.Backdrop,
  Icon: select.Icon,
  Value: select.Value,
  Field: field.Field,
  Label: field.Label,
  List: listbox.Listbox,
  Item: option.Option,
  ItemText: option.OptionText,
  ItemIndicator: option.OptionIndicator,
  Group: option.Group,
  GroupLabel: option.GroupLabel,
  Popup: popover.Popup,
};
