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
