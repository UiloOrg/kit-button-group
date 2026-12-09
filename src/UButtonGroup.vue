<script lang="ts">
import type { ButtonGroupSize, ButtonGroupVariant } from '@uilo/kit-config';

/** 按钮组属性。 */
export interface Props {
  /**
   * 组内按钮的统一尺寸；不传时使用全局默认尺寸。
   */
  size?: ButtonGroupSize;
  /**
   * 组内按钮的统一视觉层级；不传时由按钮自身决定。
   */
  variant?: ButtonGroupVariant;
  /**
   * 是否占满父容器宽度。
   * @default false
   */
  block?: boolean;
  /**
   * 是否纵向排列。
   * @default false
   */
  vertical?: boolean;
  /**
   * 可访问名称。
   */
  label?: string;
}

/** 按钮组插槽。 */
export interface Slots {
  /** 按钮。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { BUTTON_GROUP_KEY, resolveSize, useUiloConfig, useComponentProps } from '@uilo/kit-config';
import { computed, provide } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  size: undefined,
  variant: undefined,
  block: false,
  vertical: false,
  label: '',
});
const props = useComponentProps('UButtonGroup', rawProps);
defineSlots<Slots>();

const config = useUiloConfig();
const resolvedSize = computed<ButtonGroupSize>(() =>
  resolveSize(props.size ?? config.value.size, ['sm', 'md', 'lg'] as const),
);
const resolvedVariant = computed<ButtonGroupVariant | undefined>(() => props.variant);

provide(BUTTON_GROUP_KEY, { size: resolvedSize, variant: resolvedVariant });
</script>

<template>
  <div
    class="u-button-group"
    :class="{ 'u-button-group--vertical': vertical, 'u-button-group--block': block }"
    role="group"
    v-bind="label ? { 'aria-label': label } : {}"
  >
    <slot />
  </div>
</template>

<style scoped>
.u-button-group {
  display: inline-flex;
  vertical-align: middle;
}

.u-button-group--vertical {
  flex-direction: column;
}

.u-button-group--block {
  display: flex;
  width: 100%;
}

.u-button-group--block :deep(.u-button) {
  flex: 1;
}

.u-button-group--block.u-button-group--vertical :deep(.u-button) {
  flex: none;
}

.u-button-group :deep(.u-button) {
  border-radius: 0;
}

.u-button-group :deep(.u-button:not(:first-child)) {
  margin-inline-start: calc(-1 * var(--uilo-pixel-offset));
}

.u-button-group :deep(.u-button:first-child) {
  border-start-start-radius: var(--uilo-radius-md);
  border-end-start-radius: var(--uilo-radius-md);
}

.u-button-group :deep(.u-button:last-child) {
  border-start-end-radius: var(--uilo-radius-md);
  border-end-end-radius: var(--uilo-radius-md);
}

@media (hover: hover) and (pointer: fine) {
  .u-button-group :deep(.u-button:hover) {
    position: relative;
    z-index: 1;
  }
}

.u-button-group :deep(.u-button:focus-visible) {
  position: relative;
  z-index: 1;
}

.u-button-group--vertical :deep(.u-button:not(:first-child)) {
  margin-inline-start: 0;
  margin-block-start: calc(-1 * var(--uilo-pixel-offset));
}

.u-button-group--vertical :deep(.u-button:first-child) {
  border-start-start-radius: var(--uilo-radius-md);
  border-start-end-radius: var(--uilo-radius-md);
  border-end-start-radius: 0;
  border-end-end-radius: 0;
}

.u-button-group--vertical :deep(.u-button:last-child) {
  border-start-start-radius: 0;
  border-start-end-radius: 0;
  border-end-start-radius: var(--uilo-radius-md);
  border-end-end-radius: var(--uilo-radius-md);
}

@media (width <= 480px) {
  .u-button-group:not(.u-button-group--vertical) {
    flex-direction: column;
  }

  .u-button-group:not(.u-button-group--vertical) :deep(.u-button) {
    width: 100%;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .u-button-group:not(.u-button-group--vertical) :deep(.u-button:not(:first-child)) {
    margin-inline-start: 0;
    margin-block-start: calc(-1 * var(--uilo-pixel-offset));
  }

  .u-button-group:not(.u-button-group--vertical) :deep(.u-button:first-child) {
    border-start-start-radius: var(--uilo-radius-md);
    border-start-end-radius: var(--uilo-radius-md);
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  .u-button-group:not(.u-button-group--vertical) :deep(.u-button:last-child) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
    border-end-start-radius: var(--uilo-radius-md);
    border-end-end-radius: var(--uilo-radius-md);
  }
}
</style>
