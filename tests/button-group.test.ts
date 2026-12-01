import { UButton } from '@uilo/kit-button';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UButtonGroup } from '../src';

describe('UButtonGroup', () => {
  it('提供分组语义与可访问名称', () => {
    const wrapper = mount(UButtonGroup, {
      props: { label: '视图切换' },
      slots: { default: () => h(UButton, null, () => '操作') },
    });
    expect(wrapper.attributes('role')).toBe('group');
    expect(wrapper.attributes('aria-label')).toBe('视图切换');
  });

  it('尺寸与层级下发给子按钮', () => {
    const wrapper = mount(UButtonGroup, {
      props: { size: 'lg', variant: 'primary' },
      slots: {
        default: () => [h(UButton, null, () => '左'), h(UButton, null, () => '右')],
      },
    });
    const button = wrapper.findAll('.u-button')[0];
    expect(button.classes()).toContain('u-button--lg');
    expect(button.classes()).toContain('u-button--primary');
  });

  it('子按钮显式属性优先于组', () => {
    const wrapper = mount(UButtonGroup, {
      props: { variant: 'primary' },
      slots: { default: () => h(UButton, { variant: 'danger' }, () => '删除') },
    });
    expect(wrapper.find('.u-button').classes()).toContain('u-button--danger');
  });

  it('支持纵向排列', () => {
    const wrapper = mount(UButtonGroup, {
      props: { vertical: true },
      slots: { default: () => h(UButton, null, () => '操作') },
    });
    expect(wrapper.classes()).toContain('u-button-group--vertical');
  });

  it('支持占满父容器宽度', () => {
    const wrapper = mount(UButtonGroup, {
      props: { block: true },
      slots: { default: () => h(UButton, null, () => '操作') },
    });
    expect(wrapper.classes()).toContain('u-button-group--block');
  });
});
