# Brand inventory and rights review

[Providers and coding agents](providers.json) and [ecosystem integrations](ecosystem.json)
are review records, **not a list of available imports**. A proposed filename or
component name reserves a spelling; it does not establish rights. If the mark is
unavailable, restricted or unsuitable for the current surface, show the core
`AiIcon` next to the **visible product name**. Hide the redundant icon from
assistive technology and name the control by its action. Never substitute the
vendor logo for a product mark by default.

## Add or review a candidate

Add one object per identity to the appropriate JSON array. Start with `pending`.
Use strings for all fields except `aliases` and `permissions`. Keep every key:
write `"unknown"` for an unresolved fact, not an empty string or an inferred grant.

| Fields                                            | What the reviewer records                                                                                                                                                                                                    |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `relationship`                            | Official display name and whether this identifies the provider, product, model, project or protocol. Identify the owner separately from the product.                                                                         |
| `aliases`                                         | Array of verified alternative names for that identity, or `[]`. Do not repeat names, including case variants, or add related products for search traffic.                                                                    |
| `slug`, `exportName`                              | Lowercase, hyphen-separated SVG basename without `.svg` and exact React identifier ending in `Icon`. Preserve acronym casing.                                                                                                |
| `source`, `reviewed`                              | Official asset URL and retrieval/review date (`YYYY-MM-DD`). For a deferred identity, cite the official identity page if no asset is available. Record the version in `rationale` when relevant.                             |
| `guidelines`, `license`                           | Public URLs for trademark/brand rules and the license covering the **artwork** respectively. Cite the relevant clauses and any additional public evidence in `rationale`. Do not publish private correspondence.             |
| `status`, `rationale`                             | Decision below and why it follows from the evidence. Specify the approved variant and any limits, or what prevents approval.                                                                                                 |
| `permissions`                                     | Object with `redistribution` (public npm package, including SVG and React), `gallery` (public display), `copy` (copy SVG action), `modification`, `monochrome` and `officialColors`. Each is `"yes"`, `"no"` or `"unknown"`. |
| `notices`, `minimumSize`, `spacing`, `background` | Required attribution, copyright and license notices; minimum dimensions and units; clear space; permitted backgrounds. If review establishes no requirement, state that explicitly. Silence is not permission.               |

Check **both** the artwork license and the trademark conditions for each use.
A downloadable press kit, a code repository's license or an existing third-party
icon package is not sufficient proof. Only `yes` permits the corresponding use.
For example, permission to redistribute does not enable a gallery copy button.
Do not simplify, trace, crop or recolor a mark merely to match core icons.

## Decide what can ship

- `approved`: one unique mark. Require public evidence, complete restrictions
  and notices, `redistribution: "yes"` and at least one permitted rendering
  (`monochrome` or `officialColors`). Verify the actual asset meets these terms.
- `shared`: another identity explicitly authorized to use an approved mark.
  Record the evidence for that identity and reuse the approved `slug` and
  `exportName`, without broadening permissions. Do not add a second SVG, export
  or alias entry for its name. Common ownership alone is insufficient.
- `pending`: missing or ambiguous evidence, including an unverified shared
  identity. Describe the open question. No artwork or public export.
- `excluded`: known incompatibility or no applicable mark. Keep the reason
  visible; no artwork or public export.

From the repository root, run `node icons/scripts/validate-brands.mjs` to check
both inventories together. `approved` counts unique cleared marks, not files
observed in a release. `shared` counts additional cleared identities and
`aliases` counts alternate names on cleared records only. `pending` and
`excluded` are separate deferrals. The validator checks structure, collisions
and permission consistency, not the substance or availability of linked terms.
Run `node --test icons/scripts/validate-brands.test.mjs` for fictional examples.

## Release, update or retire

1. Have a second reviewer check the evidence before adding artwork. Compare the
   SVG and React output to the authorized source at permitted sizes and on all
   supported themes. Use the fallback instead of violating size, contrast,
   spacing, color or background requirements.
2. Keep third-party artwork **outside Lumen's MIT grant**. Include the applicable
   terms, attribution and required notices with the distributed assets. Inspect
   the packed package, exports and gallery against the approved inventory;
   confirm that copy and display respect their individual permissions.
3. Recheck links and conditions before release and whenever artwork, ownership
   or guidelines change. Update `reviewed`, evidence, restrictions and rationale
   together. Reassess every shared identity. Suspend affected uses immediately
   on uncertainty; return the records to `pending` or mark them `excluded`.
4. To retire a mark, retain the decision record, remove artwork, generated
   exports and gallery/copy references, and rebuild from clean output. Verify
   the package no longer includes it. Document the removal and fallback in the
   release changeset; account for breaking imports and any obligations for
   previously distributed versions.
