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
