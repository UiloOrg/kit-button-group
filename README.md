<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UButtonGroup Button Group

English | [简体中文](https://github.com/UiloOrg/kit-button-group/blob/main/README.zh-CN.md)

Adjacent buttons sharing borders and corner radius.

- Category: Basic
- Repository: [UiloOrg/kit-button-group](https://github.com/UiloOrg/kit-button-group)
- Documentation: [uiloorg.github.io/kit/components/button-group](https://uiloorg.github.io/kit/components/button-group)

## Install

```bash
pnpm add @uilo/kit-button-group
```

## Usage

```ts
import { UButtonGroup } from '@uilo/kit-button-group';
```

## Examples

### Basic usage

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

### Sizes, variants, vertical and block layout

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Small size</h3>
      <UButtonGroup size="sm" variant="secondary" label="Small size">
        <UButton>Left</UButton>
        <UButton>Center</UButton>
        <UButton>Right</UButton>
      </UButtonGroup>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical</h3>
      <UButtonGroup size="lg" variant="primary" label="Vertical" vertical>
        <UButton>Copy</UButton>
        <UButton>Paste</UButton>
        <UButton>Delete</UButton>
      </UButtonGroup>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Block</h3>
      <UButtonGroup block label="Block">
        <UButton>Cancel</UButton>
        <UButton variant="primary">Save</UButton>
      </UButtonGroup>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### Props

| Prop        | Type                 | Default | Description                                                      |
| ----------- | -------------------- | ------- | ---------------------------------------------------------------- |
| `size?`     | `ButtonGroupSize`    | `—`     | Shared size for child buttons; falls back to the global default. |
| `variant?`  | `ButtonGroupVariant` | `—`     | Shared visual variant for child buttons.                         |
| `block?`    | `boolean`            | `false` | Fill the parent width.                                           |
| `vertical?` | `boolean`            | `false` | Stack buttons vertically.                                        |
| `label?`    | `string`             | `''`    | Accessible name for the group.                                   |

### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Buttons.    |

### Type definitions

#### `ButtonGroupSize`

```ts
'sm' | 'md' | 'lg';
```

#### `ButtonGroupVariant`

```ts
'primary' | 'secondary' | 'ghost' | 'danger';
```
