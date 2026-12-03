# products-pattern-skills-fixtures

Vite + React 18 + TypeScript fixture app used to test a skill that migrates
deprecated prebuilt patterns from `@carbon/ibm-products` to their replacements.
Commit `main` is the **untouched baseline**; run the skill on the
`migration-test` branch so the migration is a reviewable diff.

```sh
yarn install
yarn typecheck   # tsc --noEmit  (must pass on main)
yarn build       # vite build    (must pass on main)
yarn lint        # eslint
yarn dev
```

## Intentional setup choices

| Item | State | Why |
| --- | --- | --- |
| `@carbon/ibm-products` | `^2.104.0` | Still exports every deprecated pattern below |
| `@carbon/react` | pinned to `1.121.0` | `ibm-products@2.104` imports `@carbon/react/icons`, which `@carbon/react@>=1.121.1` no longer ships; this is the newest version that builds |
| `@carbon/utilities-react`, `classnames`, `prop-types` | **not** direct dependencies | The skill should detect them as missing and ask before installing (they exist only as transitive, hoisted packages of ibm-products) |
| `src/components/` | does not exist | The skill should propose creating it |
| `src/index.scss` | `@use '@carbon/react'` plus the ibm-products SCSS with `$pkg-prefix: 'c4p'` | Compiles and renders today |

Known baseline noise: `CreateModalPage` passes `portalTarget={document.body}`,
which the library's `PropTypes.node` check flags in dev only (types accept it
via a cast).

## Pages and expected migration outcome

| # | File | Component(s) used | Expected outcome |
| --- | --- | --- | --- |
| 1 | `src/CreateModalPage.tsx` | `CreateModal` | **migrate** |
| 2 | `src/TopicTearsheet.jsx` | `CreateTearsheet`, `CreateTearsheetStep` (`disableSubmit`, step-level `onNext`); plain JS | **migrate** (must handle `.jsx`) |
| 3 | `src/CreateFullPagePage.tsx` | `CreateFullPage`, `CreateFullPageStep` x2 | **migrate** |
| 4 | `src/CreateSidePanelPage.tsx` | `CreateSidePanel` | **migrate** |
| 5 | `src/CreateTearsheetNarrowPage.tsx` | `CreateTearsheetNarrow` | **migrate** |
| 6 | `src/AboutModalPage.tsx` | `AboutModal` | **migrate** |
| 7 | `src/ApiKeyPage.tsx` | `APIKeyModal` (`onClose`, `modalLabel`, `apiKeyName`, download props) | **migrate** |
| 8 | `src/ExportModalPage.tsx` | `ExportModal` (`filename`, `preformattedExtensions`) | **migrate** |
| 9 | `src/ImportModalPage.tsx` | `ImportModal` (`accept`) | **migrate** |
| 10 | `src/RemoveModalPage.tsx` | `RemoveModal` (`resourceName`, `label`, `textConfirmation`) | **migrate** |
| 11 | `src/EmptyStatesPage.tsx` | `NotFoundEmptyState`, `NoDataEmptyState` (`illustrationTheme`) | **migrate** |
| 12 | `src/AddSelectPage.tsx` | `MultiAddSelect`, `SingleAddSelect` | **migrate** |
| 13 | `src/EditTearsheetPage.tsx` | `EditTearsheet`, `EditTearsheetForm` | **no pattern** (no replacement exists; leave and report) |
| 14 | `src/DatagridPage.tsx` | `Datagrid`, `useDatagrid` | **no pattern** (leave and report) |
| 15 | `src/TearsheetOnlyPage.tsx` | `Tearsheet`, `PageHeader` | **codemod** (do not migrate; point to `@carbon/upgrade`) |
| 16 | `src/shared/Mixed.tsx` | one import of `CreateModal`, `RemoveModal`, `NoDataEmptyState` (migrate) with `Tearsheet`, `PageHeader` (codemod) | **migrate partially**: rewrite only the migrated specifiers, keep `Tearsheet`/`PageHeader` imported from `@carbon/ibm-products`, no broken import |

`src/App.tsx` wires every page into a Carbon `SideNav` so each one is reachable.
