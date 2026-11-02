import combobox from "./combobox.module.css";
import field from "../field";
import input from "../input-group";
import listbox from "../listbox";
import popover from "../popover";
import option from "../option";

export default {
  ...combobox,
  Label: field.Label,
  Trigger: input.Button,
  Clear: input.Button,
  InputGroup: input.InputGroup,
  Input: input.Input,
  Popup: popover.Popup,
  Item: option.Option,
  ItemText: option.OptionText,
  ItemIndicator: option.OptionIndicator,
  List: listbox.Listbox,
  Group: option.Group,
  GroupLabel: option.GroupLabel,
};
