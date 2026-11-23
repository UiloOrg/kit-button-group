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
