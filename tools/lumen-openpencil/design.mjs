import { readFileSync } from "node:fs";
import { themes, evidence, cases } from "./cases.mjs";
import assert from "node:assert/strict";

const names = { button: "Button", textinput: "TextInput", dialog: "Dialog" };
export function location(c) {
  const page = themes[c.theme] + " / " + c.density;
  const name =
    c.component === "dialog" ? "Viewport=" + c.width : "Story=" + c.story + ", State=" + c.state;
  return [page, names[c.component], name];
}
export function lookup(g, c) {
  let current = g.getNode(g.rootId);
  for (const name of location(c)) {
    current = g.getChildren(current.id).find((n) => n.name === name);
    assert(current, "Missing " + name);
  }
  return current;
}
export function design(
  g,
  vars,
  c,
  capture = JSON.parse(readFileSync(evidence + "/" + c.key + ".json")),
) {
  assert.equal(capture.key, c.key);
  const { nodes } = capture;
  const [box] = nodes;
  const [pageName, setName, name] = location(c);
  const modes = {};
  for (const col of g.variableCollections.values()) {
    const label = { Theme: themes[c.theme], Density: c.density }[col.name];
    if (label) modes[col.id] = col.modes.find((m) => m.name === label).modeId;
  }
  function value(path) {
    const v = vars.get(path);
    assert(v, path);
    return g.resolveVariable(v.id, modes[v.collectionId]);
  }
  const space = (k) => value("spacing/" + k);
  const color = (k) => "colors/" + k;
  const fill = (k) => [{ color: value(color(k)), type: "SOLID", visible: true, opacity: 1 }];
  const paint = (k) => ({ "fills/0/color": color(k) });
  const stretch = { layoutAlignSelf: "STRETCH", horizontalConstraint: "STRETCH" };
  const middle = { layoutMode: "HORIZONTAL", counterAxisAlign: "CENTER" };
  const vertical = { layoutMode: "VERTICAL", primaryAxisSizing: "HUG" };
  const dims = (n) => ({ width: n.width, height: n.height });
  const page = g.getPages().find((p) => p.name === pageName) ?? g.addPage(pageName);
  function upsert(parent, type, name, props, bindings = {}, master) {
    const old = g.getChildren(parent.id).find((n) => n.name === name);
    const data = { ...props, name };
    for (const [key, path] of Object.entries(bindings))
      if (!key.includes("/")) data[key] = value(path);
    if (old) {
      assert.equal(old.type, type);
      g.updateNode(old.id, data);
    }
    const n =
      old ??
      (master ? g.createInstance(master.id, parent.id, data) : g.createNode(type, parent.id, data));
    for (const [field, path] of Object.entries(bindings))
      g.bindVariable(n.id, field, vars.get(path).id);
    return n;
  }
  const layout = {
    button: [0, 340, 960, 80],
    textinput: [400, 400, 760, 140],
    dialog: [880, 640, 760, 340],
  }[c.component];
  const set =
    g.getChildren(page.id).find((n) => n.name === setName) ??
    upsert(page, "COMPONENT_SET", setName, {
      x: layout[0],
      y: 0,
      width: layout[1],
      height: layout[2],
      variableModes: modes,
      clipsContent: false,
    });
  const row = cases
    .filter((x) => x.component === c.component && x.theme === c.theme && x.density === c.density)
    .findIndex((x) => x.key === c.key);
  const position = { x: 32, y: 32 + row * layout[3], variableModes: modes };
  function text(parent, title, n, role, ink, props = {}) {
    const p = "typography/" + role + "/";
    const fontSize = value(p + "fontSize");
    return upsert(
      parent,
      "TEXT",
      title,
      {
        ...dims(n),
        text: n.text,
        fontFamily: value(p + "fontFamily")
          .split(",")[0]
          .replaceAll("'", ""),
        fontWeight: value(p + "fontWeight"),
        lineHeight: { unit: "PIXELS", value: fontSize * value(p + "lineHeight") },
        fills: fill(ink),
        textAutoResize: "WIDTH_AND_HEIGHT",
        ...props,
      },
      { fontSize: p + "fontSize", ...paint(ink) },
    );
  }
  function border(k, weight = "outlineWidth") {
    return {
      strokes: [{ ...fill(k)[0], weight: value(weight), align: "INSIDE" }],
      strokeWeight: value(weight),
    };
  }
  const stroke = (k, w = "outlineWidth") => ({ "strokes/0/color": color(k), strokeWeight: w });
  const radius = { cornerRadius: "rounded/md" };
  function pad(x, y = x) {
    return {
      paddingLeft: "spacing/" + x,
      paddingRight: "spacing/" + x,
      paddingTop: "spacing/" + y,
      paddingBottom: "spacing/" + y,
    };
  }
  function button(parent, title, where, b, label, variant, state) {
    const disabled = ["disabled", "loading"].includes(variant);
    const [bg, ink, line] = disabled
      ? ["disabled-surface", "disabled-on-surface"]
      : {
          primary: [
            "primary" + (["hover", "pressed"].includes(state) ? "-" + state : ""),
            "on-primary",
          ],
          secondary: ["surface-container", "on-surface", "outline-strong"],
          quiet: ["surface", "on-surface"],
          "primary-destructive": ["error", "on-error"],
          "secondary-destructive": ["surface-container", "error", "error"],
        }[variant];
    const edge = line;
    const weight = "outlineWidth";
    const strokeProps = border(edge || bg, weight);
    if (!edge) strokeProps.strokes[0].opacity = 0;
    const component = upsert(
      parent,
      "COMPONENT",
      title,
      {
        ...where,
        ...dims(b),
        ...middle,
        primaryAxisAlign: "CENTER",
        primaryAxisSizing: "HUG",
        counterAxisSizing: "HUG",
        fills: fill(bg),
        ...strokeProps,
        strokesIncludedInLayout: true,
      },
      {
        ...paint(bg),
        ...stroke(edge || bg, weight),
        ...radius,
        ...pad("md", "sm"),
        itemSpacing: "spacing/sm",
        minHeight: "spacing/target",
        minWidth: "spacing/target",
      },
    );
    const offset = { x: label.x - b.x, y: label.y - b.y };
    if (variant === "loading")
      upsert(
        component,
        "ELLIPSE",
        "Progress",
        {
          ...dims(label),
          ...offset,
          arcData: { startingAngle: 0, endingAngle: Math.PI * 1.6, innerRadius: 0.77 },
          fills: fill(ink),
        },
        paint(ink),
      );
    else text(component, "Label", label, "label-lg", ink, offset);
    if (state === "focus") {
      // Chromium paints a one-device-pixel contrast line inside the native auto outline at 1x.
      const d = space("focus-offset") - 1;
      const ring = upsert(
        component,
        "RECTANGLE",
        "Keyboard focus",
        {
          layoutPositioning: "ABSOLUTE",
          x: d,
          y: d,
          width: b.width - 2 * d,
          height: b.height - 2 * d,
          horizontalConstraint: "STRETCH",
          verticalConstraint: "STRETCH",
          ...border("on-primary"),
        },
        { ...stroke("on-primary"), ...radius },
      );
      g.unbindVariable(ring.id, "strokeWeight");
      g.updateNode(ring.id, {
        strokeWeight: 1,
        strokes: ring.strokes.map((s) => ({ ...s, weight: 1 })),
      });
    }
    return component;
  }
  if (c.component === "button") return button(set, name, position, box, nodes[1], c.story, c.state);
  if (c.component === "textinput") {
    const invalid = c.story === "with-error",
      disabled = c.story === "disabled";
    const surface = disabled ? "disabled-surface" : "surface-container";
    const ink = disabled ? "disabled-on-surface" : "on-surface";
    const muted = disabled ? ink : "on-surface-variant";
    const edge = invalid ? "error" : disabled ? ink : "outline-control";
    const field = upsert(
      set,
      "COMPONENT",
      name,
      { ...position, ...vertical, ...dims(box), clipsContent: false },
      { itemSpacing: "spacing/xs" },
    );
    const label = nodes[1],
      input = nodes.find((n) => n.tag === "input");
    if (invalid) {
      const cue = nodes[2];
      const group = upsert(field, "FRAME", "Field label", {
        ...dims(label),
        ...stretch,
        ...middle,
      });
      text(
        group,
        "Caption",
        { ...label, width: cue.x - label.x, text: label.text.split(" (")[0] },
        "label-md",
        ink,
      );
      text(group, "Required", cue, "caption", muted, { x: cue.x - label.x });
    } else text(field, "Label", label, "label-md", ink, { ...stretch, textAutoResize: "HEIGHT" });
    const control = upsert(
      field,
      "FRAME",
      "Control",
      {
        ...dims(input),
        ...stretch,
        ...middle,
        y: input.y - box.y,
        fills: fill(surface),
        ...border(edge),
        clipsContent: false,
        strokesIncludedInLayout: true,
      },
      { ...radius, ...pad("sm"), minHeight: "spacing/target", ...stroke(edge), ...paint(surface) },
    );
    const h = value("typography/input-lg/fontSize") * value("typography/input-lg/lineHeight");
    const inset = space("sm") + value("outlineWidth");
    text(control, "Value", input, "input-lg", invalid || disabled ? ink : muted, {
      x: inset,
      y: (input.height - h) / 2,
      width: input.width - 2 * inset,
      height: h,
      layoutGrow: 1,
      textAutoResize: "HEIGHT",
    });
    if (c.state === "focus") {
      const d = space("focus-offset") + value("focusRingWidth");
      upsert(
        control,
        "RECTANGLE",
        "Keyboard focus",
        {
          layoutPositioning: "ABSOLUTE",
          x: -d,
          y: -d,
          width: input.width + 2 * d,
          height: input.height + 2 * d,
          horizontalConstraint: "STRETCH",
          verticalConstraint: "STRETCH",
          ...border("focus-ring", "focusRingWidth"),
        },
        { ...radius, ...stroke("focus-ring", "focusRingWidth") },
      );
    }
    const helper = nodes.find((n) => n.tag === "span" && n.y > input.y);
    if (helper) {
      const msg = upsert(
        field,
        "FRAME",
        "Feedback",
        { ...dims(helper), ...middle, ...stretch, y: helper.y - box.y },
        { itemSpacing: "spacing/xs" },
      );
      const icon = nodes.find((n) => n.tag === "svg");
      if (icon)
        text(msg, "Error icon", { ...icon, text: "⚠" }, "title-md", "error", {
          textAutoResize: "NONE",
          textAlignHorizontal: "CENTER",
        });
      const x = icon ? icon.width + space("xs") : 0;
      text(msg, "Message", helper, "caption", invalid ? "error" : muted, {
        x,
        width: helper.width - x,
        layoutGrow: 1,
        textAutoResize: "HEIGHT",
        textAlignVertical: "CENTER",
      });
    }
    return field;
  }
  const shadow = (k) => value("shadow/modal/" + k);
  const surface = "surface-container";
  const effects = [
    {
      type: "DROP_SHADOW",
      visible: true,
      color: shadow("color"),
      offset: { x: shadow("offsetX"), y: shadow("offsetY") },
      radius: shadow("blur"),
      spread: shadow("spread"),
    },
  ];
  const bindings = {};
  for (const [field, key] of Object.entries({
    color: "color",
    offsetX: "offsetX",
    offsetY: "offsetY",
    radius: "blur",
    spread: "spread",
  }))
    bindings["effects/0/" + field] = "shadow/modal/" + key;
  const dialog = upsert(
    set,
    "COMPONENT",
    name,
    { ...position, ...dims(box), ...vertical, effects, fills: fill(surface) },
    {
      ...paint(surface),
      ...bindings,
      ...pad("lg"),
      itemSpacing: "spacing/md",
      cornerRadius: "rounded/lg",
      maxWidth: "container/modal-md",
    },
  );
  const [close, , title, description, content, , actions, action, label] = nodes.slice(1);
  for (const [slot, n, role, ink] of [
    ["Title", title, "title-md", "on-surface"],
    ["Description", description, "body-md", "on-surface-variant"],
    ["Content", content, "body-md", "on-surface"],
  ]) {
    text(dialog, slot, n, role, ink, {
      x: n.x - box.x,
      y: n.y - box.y,
      ...stretch,
      textAutoResize: "HEIGHT",
    });
  }
  const rowNode = upsert(
    dialog,
    "FRAME",
    "Actions",
    {
      ...dims(actions),
      ...stretch,
      ...middle,
      primaryAxisAlign: "MAX",
      x: actions.x - box.x,
      y: actions.y - box.y,
    },
    { itemSpacing: "spacing/sm" },
  );
  const master = button(
    page,
    "Dialog action",
    { x: 900, y: 830, variableModes: modes },
    action,
    label,
    "primary",
    "default",
  );
  upsert(rowNode, "INSTANCE", "Confirm", { x: action.x - actions.x, y: 0 }, {}, master);
  const dismiss = upsert(
    page,
    "COMPONENT",
    "Dialog close",
    {
      x: 1050,
      y: 830,
      ...dims(close),
      ...middle,
      primaryAxisAlign: "CENTER",
      variableModes: modes,
    },
    { width: "spacing/target", height: "spacing/target" },
  );
  text(dismiss, "Close", { ...close, text: "×" }, "headline-md", "on-surface-variant", {
    textAlignHorizontal: "CENTER",
    textAlignVertical: "CENTER",
    textAutoResize: "NONE",
  });
  upsert(
    dialog,
    "INSTANCE",
    "Dismiss",
    {
      layoutPositioning: "ABSOLUTE",
      horizontalConstraint: "MAX",
      x: close.x - box.x,
      y: close.y - box.y,
    },
    {},
    dismiss,
  );
  return dialog;
}
