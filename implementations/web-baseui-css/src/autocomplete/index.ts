import field from "../field";
import input from "../input-group";
import popover from "../popover";
import option from "../option";
import listbox from "../listbox";
import autocomplete from "./autocomplete.module.css";

export default {
  Trigger: autocomplete.Trigger,
  Value: autocomplete.Value,
  Empty: autocomplete.Empty,
  Field: field.Field,
  Input: input.Input,
  InputGroup: input.InputGroup,
  Popup: popover.Popup,
  Item: option.Option,
  List: listbox.Listbox,
};
