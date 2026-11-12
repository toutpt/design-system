export default {
  extends: ["stylelint-config-standard"],
  rules: {
    "color-named": "always-where-possible",
    "declaration-block-no-duplicate-properties": true,
    "function-calc-no-unspaced-operator": true,
    "max-nesting-depth": 5,
    "selector-class-pattern": ["[a-zA-Z0_]", { resolveNestedSelectors: true }],
    "selector-id-pattern": "^(?!_).*$",
    "selector-max-compound-selectors": null,
    "selector-max-id": null,
    "selector-no-qualifying-type": [true, { ignore: ["attribute"] }],
  },
};
