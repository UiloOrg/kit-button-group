# UButtonGroup 按钮组

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

紧贴排列的按钮组，共享边框与圆角。

- 分类：基础
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-button-group
```

按需引入样式：

```ts
import '@uilo/kit-button-group/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <UButtonGroup label="视图切换">
    <UButton>日</UButton>
    <UButton>周</UButton>
    <UButton>月</UButton>
  </UButtonGroup>
</template>
```

## API

### 属性

| 属性        | 类型            | 默认值  | 说明                                           |
| ----------- | --------------- | ------- | ---------------------------------------------- |
| `size?`     | `ButtonSize`    | `—`     | 组内按钮的统一尺寸；不传时使用全局默认尺寸。   |
| `variant?`  | `ButtonVariant` | `—`     | 组内按钮的统一视觉层级；不传时由按钮自身决定。 |
| `vertical?` | `boolean`       | `false` | 是否纵向排列。                                 |
| `label?`    | `string`        | `—`     | 可访问名称。                                   |

### 插槽

| 插槽      | 说明   |
| --------- | ------ |
| `default` | 按钮。 |

## 示例

- `BasicDemo.vue`：基础用法
- `SizesDemo.vue`：尺寸与状态
