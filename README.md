# UButtonGroup Button Group

English | [简体中文](https://github.com/UiloOrg/kit-button-group/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Adjacent buttons sharing borders and corner radius.

- Category：Basic
- Since：0.1.0
- Repository：[UiloOrg/kit-button-group](https://github.com/UiloOrg/kit-button-group)

## Install

```bash
pnpm add @uilo/kit-button-group
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Basic group</h3>
    <UButtonGroup label="View switch">
      <UButton>Day</UButton>
      <UButton>Week</UButton>
      <UButton>Month</UButton>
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `SizesDemo.en-US.vue`: Sizes, variants and vertical layout

## API

### Props

| Prop        | Type                 | Default | Description                                                      |
| ----------- | -------------------- | ------- | ---------------------------------------------------------------- |
| `size?`     | `ButtonGroupSize`    | `—`     | Shared size for child buttons; falls back to the global default. |
| `variant?`  | `ButtonGroupVariant` | `—`     | Shared visual variant for child buttons.                         |
| `vertical?` | `boolean`            | `false` | Stack buttons vertically.                                        |
| `label?`    | `string`             | `—`     | Accessible name for the group.                                   |

### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Buttons.    |
