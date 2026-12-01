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
