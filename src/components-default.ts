import type { Props as UButtonGroupProps, Slots as UButtonGroupSlots } from './UButtonGroup.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UButtonGroup?: UiloComponentDefault<UButtonGroupProps, object, UButtonGroupSlots>;
  }
}
