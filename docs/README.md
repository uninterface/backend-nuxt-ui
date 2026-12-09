# Nuxt UI backend documentation

[Package introduction](../README.md)

| Task | Read |
|---|---|
| Configure a Vue application | [Application setup](setup.md) |
| Understand stylesheet effects and presentation defaults | [Presentation and integration](presentation.md) |
| Customize presentation or check customization limits | [Customization](customization.md) |
| Build the package from a source checkout | [Package build](package-build.md) |
| Inspect assembly exports | [Package exports](exports.md) |
| Configure application tests or assess backend tests | [Testing](testing.md) |
| Apply regional presentation preferences | [Strategy support](strategies.md) |
| Inspect declared support | [Capability manifest](../capabilities.json) |

For shared APIs and behavior, use `docs/README.md` in the installed Core package.

## Presentation and control guides

| Task | Read |
| --- | --- |
| Check native integrations and limits | [Contract adaptations](contract-adaptations.md), [editor and file presentation](reviewed-components.md) |
| Configure fonts or native document content | [Default font set](typography.md), [native HTML content](native-html.md) |
| Compose and size fields | [Shared input frames](presentation.md#shared-input-frames), [segmented selection](segmented-selection.md), [choice groups](#choice-groups) |
| Use collections or tables | [Collection presentation](collections.md), [table sizing and alignment](table-columns.md) |
| Present navigation, dialogs or panels | [Navigation menus](navigation.md), [modal presentation](modals.md), [floating launchers and docking](floating-panels.md) |
| Present selection, feedback or progress | [Selection, feedback and panels](selection-feedback-panels.md), [native progress](progress.md) |

## Choice groups

Uses URadioGroup and individual UCheckbox controls, preserving ordinary checkbox Tab stops instead of inheriting Reka CheckboxGroup roving focus. Radio keys are encoded privately to distinguish empty selection from an empty-string business key. Native themes and sizing remain in use.
