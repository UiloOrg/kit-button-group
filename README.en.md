# UButtonGroup Button Group

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Adjacent buttons sharing borders and corner radius.

- Category：Basic
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-button-group
```

Import styles：

```ts
import '@uilo/kit-button-group/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <UButtonGroup label="View mode">
    <UButton>Day</UButton>
    <UButton>Week</UButton>
    <UButton>Month</UButton>
  </UButtonGroup>
</template>
```

## API

### Props

| Prop        | Type            | Default | Description                                                      |
| ----------- | --------------- | ------- | ---------------------------------------------------------------- |
| `size?`     | `ButtonSize`    | `—`     | Shared size for child buttons; falls back to the global default. |
| `variant?`  | `ButtonVariant` | `—`     | Shared visual variant for child buttons.                         |
| `vertical?` | `boolean`       | `false` | Stack buttons vertically.                                        |
| `label?`    | `string`        | `—`     | Accessible name for the group.                                   |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | Buttons.    |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `SizesDemo.en-US.vue`: Sizes, variants and vertical layout
