<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <div class="example-stack">
    <UButtonGroup size="sm" variant="secondary" label="Small size">
      <UButton>Left</UButton>
      <UButton>Center</UButton>
      <UButton>Right</UButton>
    </UButtonGroup>

    <UButtonGroup size="lg" variant="primary" label="Vertical" vertical>
      <UButton>Copy</UButton>
      <UButton>Paste</UButton>
      <UButton>Delete</UButton>
    </UButtonGroup>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}
</style>
