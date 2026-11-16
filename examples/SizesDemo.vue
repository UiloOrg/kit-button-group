<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UButtonGroup } from '@uilo/kit-button-group';
</script>

<template>
  <div class="example-stack">
    <UButtonGroup size="sm" variant="secondary" label="小尺寸">
      <UButton>左对齐</UButton>
      <UButton>居中</UButton>
      <UButton>右对齐</UButton>
    </UButtonGroup>

    <UButtonGroup size="lg" variant="primary" label="纵向排列" vertical>
      <UButton>复制</UButton>
      <UButton>粘贴</UButton>
      <UButton>删除</UButton>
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
