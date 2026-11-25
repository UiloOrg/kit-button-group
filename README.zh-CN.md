# UButtonGroup 按钮组

[English](https://github.com/UiloOrg/kit-button-group/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

紧贴排列的按钮组，共享边框与圆角。

- 分类：基础
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-button-group](https://github.com/UiloOrg/kit-button-group)

## 安装

```bash
pnpm add @uilo/kit-button-group
```

## 使用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">基础分组</h3>
    <UButtonGroup label="视图切换">
      <UButton>日</UButton>
      <UButton>周</UButton>
      <UButton>月</UButton>
    </UButtonGroup>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `SizesDemo.vue`：尺寸与状态

## API

### 属性

| 属性        | 类型                 | 默认值  | 说明                                           |
| ----------- | -------------------- | ------- | ---------------------------------------------- |
| `size?`     | `ButtonGroupSize`    | `—`     | 组内按钮的统一尺寸；不传时使用全局默认尺寸。   |
| `variant?`  | `ButtonGroupVariant` | `—`     | 组内按钮的统一视觉层级；不传时由按钮自身决定。 |
| `vertical?` | `boolean`            | `false` | 是否纵向排列。                                 |
| `label?`    | `string`             | `—`     | 可访问名称。                                   |

### 插槽

| 插槽      | 参数 | 说明   |
| --------- | ---- | ------ |
| `default` | —    | 按钮。 |
